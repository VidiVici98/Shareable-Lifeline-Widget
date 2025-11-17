/*====================================================

Dynamic Widget Loader for Lifeline Widget
Adapted from MWS floating-help-widget
Loads JSON dialog graph and renders with delivery modes

====================================================*/

(function() {
  'use strict';

  let scriptData = null;
  let currentNodeId = 'start';
  let navigationHistory = [];
  let animationMode = 'typewriter'; // 'typewriter' or 'instant'

  // Check localStorage for animation preference
  if (localStorage.getItem('lifelineAnimationMode') === 'instant') {
    animationMode = 'instant';
  }

  // Initialize dynamic widget
  async function initDynamicWidgetScript() {
    try {
      // Fetch the JSON script
      const response = await fetch('/assets/data/lifeline-widget-script.json', {
        cache: 'no-cache'
      });
      
      if (!response.ok) {
        throw new Error(`Failed to load script: ${response.status}`);
      }

      scriptData = await response.json();
      
      // Validate script structure
      if (!scriptData.nodes || !Array.isArray(scriptData.nodes)) {
        throw new Error('Invalid script structure: missing nodes array');
      }

      // Render the starting node
      showNode(currentNodeId);
      
      console.log('[Lifeline] Dynamic script loaded successfully');
    } catch (error) {
      console.warn('[Lifeline] Could not load dynamic script, using static fallback:', error);
      // Leave static HTML intact as fallback
    }
  }

  // Find node by ID
  function findNode(nodeId) {
    if (!scriptData || !scriptData.nodes) return null;
    return scriptData.nodes.find(n => n.id === nodeId);
  }

  // Select random variant from text array
  function selectVariant(textArray) {
    if (!Array.isArray(textArray) || textArray.length === 0) return '';
    const randomIndex = Math.floor(Math.random() * textArray.length);
    return textArray[randomIndex];
  }

  // Show a node with delivery animation
  function showNode(nodeId) {
    const node = findNode(nodeId);
    if (!node) {
      console.error(`[Lifeline] Node not found: ${nodeId}`);
      return;
    }

    currentNodeId = nodeId;

    // Find the panel container
    const panel = document.querySelector('.lifeline-float-panel');
    if (!panel) {
      console.error('[Lifeline] Panel container not found');
      return;
    }

    // Get or create dynamic content container
    let dynamicContainer = panel.querySelector('.lifeline-dynamic-content');
    if (!dynamicContainer) {
      dynamicContainer = document.createElement('div');
      dynamicContainer.className = 'lifeline-dynamic-content';
      
      // Hide static steps
      const staticSteps = panel.querySelectorAll('.lifeline-float-step');
      staticSteps.forEach(step => {
        step.style.display = 'none';
      });
      
      panel.appendChild(dynamicContainer);
    }

    // Clear previous content
    dynamicContainer.innerHTML = '';

    // Create step container
    const stepContainer = document.createElement('div');
    stepContainer.className = 'lifeline-float-step active';
    stepContainer.setAttribute('data-dynamic-step', nodeId);
    
    // Add tone class if available
    if (node.delivery && node.delivery.tone) {
      stepContainer.setAttribute('data-tone', node.delivery.tone);
    }

    // Create message element
    const messageElem = document.createElement('p');
    messageElem.className = 'lifeline-float-message';
    messageElem.setAttribute('role', 'status');
    
    // Select variant text
    const messageText = selectVariant(node.text);

    // Create thinking dots container (shown during typewriter)
    const thinkingDots = document.createElement('div');
    thinkingDots.className = 'lifeline-thinking-dots';
    thinkingDots.innerHTML = '<span></span><span></span><span></span>';
    thinkingDots.style.display = 'none';
    
    stepContainer.appendChild(thinkingDots);
    stepContainer.appendChild(messageElem);

    // Add choices
    if (node.choices && node.choices.length > 0) {
      const choicesContainer = document.createElement('div');
      choicesContainer.className = 'lifeline-choices';
      choicesContainer.style.display = 'none'; // Hide until message is shown
      
      node.choices.forEach((choice, index) => {
        let choiceElem;
        
        if (choice.go_to === 'external_link' && choice.url) {
          // External link
          choiceElem = document.createElement('a');
          choiceElem.href = choice.url;
          choiceElem.className = 'lifeline-float-link';
          choiceElem.textContent = choice.label;
          choiceElem.setAttribute('target', '_blank');
          choiceElem.setAttribute('rel', 'noopener noreferrer');
        } else {
          // Internal navigation
          choiceElem = document.createElement('button');
          choiceElem.className = 'lifeline-float-link';
          choiceElem.textContent = choice.label;
          choiceElem.setAttribute('data-goto', choice.go_to);
          
          choiceElem.addEventListener('click', () => {
            navigationHistory.push(currentNodeId);
            showNode(choice.go_to);
          });
        }
        
        choicesContainer.appendChild(choiceElem);
      });

      stepContainer.appendChild(choicesContainer);
    }

    // Add back button if history exists
    if (navigationHistory.length > 0) {
      const backButton = document.createElement('button');
      backButton.className = 'lifeline-float-back';
      backButton.textContent = 'Back';
      backButton.addEventListener('click', () => {
        const previousNode = navigationHistory.pop();
        if (previousNode) {
          showNode(previousNode);
        }
      });
      stepContainer.appendChild(backButton);
    }

    dynamicContainer.appendChild(stepContainer);

    // Deliver message with animation
    deliverMessage(messageElem, thinkingDots, messageText, node.delivery, () => {
      // Show choices after message is delivered
      const choicesContainer = stepContainer.querySelector('.lifeline-choices');
      if (choicesContainer) {
        choicesContainer.style.display = 'block';
      }
    });
  }

  // Deliver message with typewriter or instant mode
  function deliverMessage(elem, thinkingDots, text, delivery, onComplete) {
    const effectiveMode = (delivery && delivery.mode === 'instant') || animationMode === 'instant' ? 'instant' : 'typewriter';
    
    if (effectiveMode === 'instant') {
      // Instant mode
      elem.textContent = text;
      if (onComplete) onComplete();
    } else {
      // Typewriter mode
      const speed = (delivery && delivery.speed_ms) || 50;
      const pauseBefore = (delivery && delivery.pause_before_ms) || 0;
      
      // Show thinking dots during pause
      if (pauseBefore > 0) {
        thinkingDots.style.display = 'flex';
      }
      
      setTimeout(() => {
        thinkingDots.style.display = 'none';
        typewriterEffect(elem, text, speed, onComplete);
      }, pauseBefore);
    }
  }

  // Typewriter effect
  function typewriterEffect(elem, text, speed, onComplete) {
    elem.textContent = '';
    let index = 0;
    
    function typeChar() {
      if (index < text.length) {
        elem.textContent += text.charAt(index);
        index++;
        setTimeout(typeChar, speed);
      } else {
        if (onComplete) onComplete();
      }
    }
    
    typeChar();
  }

  // Toggle animation mode
  function toggleAnimationMode() {
    animationMode = animationMode === 'typewriter' ? 'instant' : 'typewriter';
    localStorage.setItem('lifelineAnimationMode', animationMode);
    console.log(`[Lifeline] Animation mode: ${animationMode}`);
  }

  // Reset to start
  function resetToStart() {
    navigationHistory = [];
    showNode('start');
  }

  // Expose functions globally
  window.initDynamicWidgetScript = initDynamicWidgetScript;
  window.LifelineWidget = window.LifelineWidget || {};
  window.LifelineWidget.toggleAnimationMode = toggleAnimationMode;
  window.LifelineWidget.resetToStart = resetToStart;

})();
