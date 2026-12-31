/*====================================================

JSON-Driven Lifeline Widget Renderer

====================================================*/

const LIFELINE_DEFAULT_BANNER = {
  title: 'Help Is Only A Call Or Click Away',
  descriptions: [
    'Free, Confidential Support is Available 24/7 Via the 988 Lifeline.',
    "Whether You're In Crisis Or Just Need A Friendly Voice, Don't Delay."
  ],
  altLanguage: {
    text: 'Necesitas ayuda en espanol?',
    linkLabel: 'Haz clic aqui',
    href: 'https://988lifeline.org/help-yourself/en-espanol/'
  },
  actions: [
    { label: 'Call Now', href: 'tel:988' },
    { label: 'Chat Online', href: 'https://988lifeline.org/chat/' }
  ]
};

const LIFELINE_DEFAULT_STEPS = {
  version: '1.0',
  startStep: 'start',
  steps: {
    start: {
      message: "I'm here to help you find support and resources. What would be most helpful right now?",
      options: [
        { label: "I'm having thoughts of suicide or self-harm", next: 'mental-health-crisis' },
        { label: "I'm worried about someone else", next: 'worried-about-someone' },
        { label: "I don't feel safe where I live", next: 'unsafe-living' },
        { label: 'I need help with housing, food, or basic needs', next: 'basic-needs' },
        { label: "I'm struggling with substance use", next: 'substance-use' },
        { label: 'I need someone to talk to', next: 'emotional-support' }
      ]
    }
  }
};

const LIFELINE_RESOURCE_DEFAULTS = {
  'mental-health': {
    crisis: {
      title: 'Immediate Mental Health Support',
      resources: [
        { title: 'Call or Text 988', type: 'link', href: 'tel:988' },
        { title: '988 Lifeline Chat', type: 'link', href: 'https://988lifeline.org/chat/' }
      ]
    },
    support: {
      title: 'Mental Health Support',
      resources: [
        { title: 'NAMI Support & Education', type: 'link', href: 'https://www.nami.org/support-education/' },
        { title: 'SAMHSA Treatment Locator', type: 'link', href: 'https://findtreatment.gov/' }
      ]
    },
    'helping-someone': {
      title: 'Guidance For Helping Someone',
      resources: [
        { title: '988: How To Help Someone', type: 'link', href: 'https://988lifeline.org/help-someone-else/' }
      ]
    }
  },
  'domestic-violence': {
    support: {
      title: 'Domestic Violence Support',
      resources: [
        { title: 'The Hotline (24/7)', type: 'link', href: 'https://www.thehotline.org/' },
        { title: 'Call 800-799-7233', type: 'link', href: 'tel:+18007997233' }
      ]
    }
  },
  'substance-abuse': {
    crisis: {
      title: 'Substance Use Crisis Support',
      resources: [
        { title: 'SAMHSA Helpline: 800-662-4357', type: 'link', href: 'tel:+18006624357' },
        { title: 'SAMHSA National Helpline', type: 'link', href: 'https://www.samhsa.gov/find-help/national-helpline' }
      ]
    },
    recovery: {
      title: 'Treatment & Recovery',
      resources: [
        { title: 'FindTreatment.gov', type: 'link', href: 'https://findtreatment.gov/' }
      ]
    }
  },
  homelessness: {
    emergency: {
      title: 'Emergency Housing',
      resources: [
        { title: 'Call 211 For Local Emergency Services', type: 'link', href: 'tel:211' }
      ]
    },
    housing: {
      title: 'Housing Assistance',
      resources: [
        { title: 'Shelter & Safe Places To Stay', type: 'group', group: 'shelter' }
      ]
    },
    food: {
      title: 'Food Assistance',
      resources: [
        { title: 'Food Assistance', type: 'group', group: 'food-assistance' }
      ]
    },
    community: {
      title: 'Community Assistance',
      resources: [
        { title: 'Finding Local Resources', type: 'group', group: 'navigation' }
      ]
    },
    'basic-needs': {
      title: 'Basic Needs Support',
      resources: [
        { title: 'Basic Needs Support', type: 'group', group: 'basic-needs' }
      ]
    }
  }
};

const LIFELINE_GROUP_ALIASES = {
  homelessness: {
    housing: 'shelter',
    community: 'navigation',
    emergency: 'shelter',
    food: 'food-assistance'
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  const bundleBasePath = getBundleBasePath();
  const paths = {
    steps: `${bundleBasePath}/data/steps.json`,
    resources: {
      homelessness: `${bundleBasePath}/data/homelessness/resources.json`,
      'domestic-violence': `${bundleBasePath}/data/domestic-violence/resources.json`,
      'mental-health': `${bundleBasePath}/data/mental-health/resources.json`,
      'substance-abuse': `${bundleBasePath}/data/substance-abuse/resources.json`
    }
  };

  const [stepsData, resourceData] = await Promise.all([
    fetchJSON(paths.steps, LIFELINE_DEFAULT_STEPS),
    loadResourceCatalogs(paths.resources)
  ]);

  const floatContainer = document.getElementById('lifeline-float-widget-container');
  const bannerContainer = document.getElementById('lifeline-banner-widget-container');

  const dismissAll = () => {
    if (floatContainer) floatContainer.style.display = 'none';
    if (bannerContainer) bannerContainer.style.display = 'none';
  };

  if (bannerContainer) {
    renderBannerWidget(bannerContainer, {
      ...LIFELINE_DEFAULT_BANNER,
      imageSrc: `${bundleBasePath}/assets/images/lifeline-phone-optimized-4.webp`
    });
    initBannerWidget(bannerContainer, dismissAll);
  }

  if (floatContainer) {
    renderFloatWidget(floatContainer, {
      iconSrc: `${bundleBasePath}/assets/images/lifeline-float-icon.svg`,
      /*
      trailBubbleSrcs: [
        `${bundleBasePath}/assets/images/trailing-bubble-1.svg`,
        `${bundleBasePath}/assets/images/trailing-bubble-2.svg`,
        `${bundleBasePath}/assets/images/trailing-bubble-3.svg`
      ],
      */
      stepsData,
      resourceData
    });
    initFloatWidget(floatContainer, dismissAll, stepsData.startStep || 'start');
  }
});

function getBundleBasePath() {
  const script = document.currentScript || Array.from(document.scripts).find((item) =>
    item.src.includes('shareable-lifeline-widget-bundle.js')
  );
  if (!script || !script.src) {
    return '';
  }

  return script.src.replace(/\/assets\/js\/shareable-lifeline-widget-bundle\.js$/, '');
}

async function fetchJSON(url, fallback) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}`);
    }

    const body = await response.text();
    if (!body.trim()) {
      return fallback;
    }

    return JSON.parse(body);
  } catch (error) {
    console.error(`Failed to load JSON from '${url}'`, error);
    return fallback;
  }
}

async function loadResourceCatalogs(resourcePaths) {
  const entries = Object.entries(resourcePaths);
  const loaded = await Promise.all(entries.map(async ([category, url]) => {
    const categoryJSON = await fetchJSON(url, {});
    return [category, categoryJSON];
  }));

  return Object.fromEntries(loaded);
}

function renderBannerWidget(container, bannerConfig) {
  const actionsHTML = bannerConfig.actions
    .map((action) => `<a href="${action.href}" target="_blank" rel="noopener noreferrer">${action.label}</a>`)
    .join('');

  container.innerHTML = `
    <div class="lifeline-banner-main minimized" role="region" aria-label="Support Resources Banner">
      <button class="lifeline-banner-toggle-btn" id="lifeline-banner-expand-btn" aria-label="Expand banner"><svg class="lifeline-banner-toggle-icon" viewBox="0 0 24 24"><g><path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm3.71,11.71a1,1,0,0,1-1.42,0L12,11.41l-2.29,2.3a1,1,0,0,1-1.42-1.42l3-3a1,1,0,0,1,1.42,0l3,3A1,1,0,0,1,15.71,13.71Z" fill="currentColor"></path></g></svg></button>
      <button class="lifeline-banner-toggle-btn" id="lifeline-banner-collapse-btn" aria-label="Collapse banner"><svg class="lifeline-banner-toggle-icon" viewBox="0 0 24 24"><g><path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm3.71,9.71-3,3a1,1,0,0,1-1.42,0l-3-3a1,1,0,0,1,1.42-1.42L12,12.59l2.29-2.3a1,1,0,0,1,1.42,1.42Z" fill="currentColor"></path></g></svg></button>
      <button class="lifeline-banner-dismiss-all-btn" id="lifeline-banner-dismiss-all-btn" aria-label="Dismiss widgets"><svg aria-describedby="lifeline-banner-dismiss-all-btn-tooltip" class="lifeline-banner-dismiss-all-icon" viewBox="0 0 24 24"><g><path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm0,16a1,1,0,1,1,1-1A1,1,0,0,1,12,18Zm1-5a1,1,0,0,1-2,0V7a1,1,0,0,1,2,0Z" fill="currentColor"></path></g></svg>
        <span class="lifeline-banner-dismiss-all-btn-tooltip" id="lifeline-banner-dismiss-all-btn-tooltip" role="tooltip">Dismiss All Widgets</span>
      </button>

      <div class="lifeline-banner__inner">
        <div class="lifeline-banner__visual">
          <img class="lifeline-banner-hero-image" id="lifeline-banner-hero-image" src="${bannerConfig.imageSrc}" alt="Phone Dialer Image That Doubles As Banner Toggle">
        </div>
        <div class="lifeline-banner__content">
          <h2 class="lifeline-banner__title">${bannerConfig.title}</h2>
          <p class="lifeline-banner__desc"><strong>${bannerConfig.descriptions[0]}</strong></p>
          <p class="lifeline-banner__desc">${bannerConfig.descriptions[1]}</p>
          <p class="lifeline-banner__alt-lang"><i>${bannerConfig.altLanguage.text} <b><a href="${bannerConfig.altLanguage.href}" target="_blank" rel="noopener noreferrer">${bannerConfig.altLanguage.linkLabel}</a></b></i></p>
          <div class="lifeline-banner__actions">${actionsHTML}</div>
        </div>
      </div>
    </div>
  `;
}

function renderFloatWidget(container, config) {
  const resolvedSteps = createResolvedSteps(config.stepsData);
  const startStep = config.stepsData.startStep || 'start';
  const trailBubbleSrcs = Array.isArray(config.trailBubbleSrcs) ? config.trailBubbleSrcs.filter(Boolean) : [];

  const stepsHTML = Object.entries(resolvedSteps)
    .map(([stepId, step]) => buildStepMarkup(stepId, step, config.resourceData, startStep))
    .join('');

  const trailHTML = trailBubbleSrcs
    .map((src, index) => `<img class="lifeline-float-trail-bubble lifeline-float-trail-bubble-${index + 1}" src="${src}" alt="" aria-hidden="true">`)
    .join('');

  container.innerHTML = `
    <div class="lifeline-float-main">
      <button class="lifeline-float-icon" aria-label="Open Resources" aria-expanded="false" aria-controls="lifeline-float-panel">
        <img src="${config.iconSrc}" alt="">
      </button>

      <div class="lifeline-float-trail" id="lifeline-float-trail" aria-hidden="true">${trailHTML}</div>

      <div class="lifeline-float-bubble" id="lifeline-float-bubble">
        <button class="lifeline-float-bubble-dismiss-btn" id="lifeline-float-bubble-dismiss-btn" aria-label="Dismiss Message"><svg class="lifeline-float-bubble-dismiss-icon" fill="currentColor" viewBox="0 0 24 24"><g><path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm3.71,12.29a1,1,0,0,1,0,1.42,1,1,0,0,1-1.42,0L12,13.42,9.71,15.71a1,1,0,0,1-1.42,0,1,1,0,0,1,0-1.42L10.58,12,8.29,9.71A1,1,0,0,1,9.71,8.29L12,10.58l2.29-2.29a1,1,0,0,1,1.42,1.42L13.42,12Z"></path></g></svg></button>
        <p id="lifeline-float-bubble-message" role="status"></p>
      </div>

      <div class="lifeline-float-panel" id="lifeline-float-panel" aria-hidden="true">
        <button class="lifeline-float-panel-close-btn" id="lifeline-float-panel-close-btn" aria-label="Close Panel"><svg class="lifeline-float-panel-close-icon" fill="currentColor" viewBox="0 0 24 24"><g><path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm3.71,12.29a1,1,0,0,1,0,1.42,1,1,0,0,1-1.42,0L12,13.42,9.71,15.71a1,1,0,0,1-1.42,0,1,1,0,0,1,0-1.42L10.58,12,8.29,9.71A1,1,0,0,1,9.71,8.29L12,10.58l2.29-2.29a1,1,0,0,1,1.42,1.42L13.42,12Z"></path></g></svg></button>
        <button class="lifeline-float-panel-dismiss-all-btn" id="lifeline-float-panel-dismiss-all-btn" aria-label="Dismiss widgets"><svg aria-describedby="lifeline-float-panel-dismiss-all-btn-tooltip" class="lifeline-float-panel-dismiss-all-icon" fill="currentColor" viewBox="0 0 24 24"><g><path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm0,16a1,1,0,1,1,1-1A1,1,0,0,1,12,18Zm1-5a1,1,0,0,1-2,0V7a1,1,0,0,1,2,0Z"></path></g></svg>
          <span class="lifeline-float-panel-dismiss-all-btn-tooltip" role="tooltip" id="lifeline-float-panel-dismiss-all-btn-tooltip">Dismiss All Widgets</span>
        </button>
        <div class="lifeline-chat-shell" aria-label="Resource chat interface">
          <div id="lifeline-chat-history" class="lifeline-chat-history" aria-live="polite"></div>
          <div id="lifeline-chat-suggestions" class="lifeline-chat-suggestions" aria-label="Suggested commands"></div>
          <div id="lifeline-chat-help" class="lifeline-chat-help" hidden></div>
          <div id="lifeline-chat-interface" class="lifeline-chat-interface">
            <button id="lifeline-chat-commands-btn" type="button" aria-expanded="false" aria-controls="lifeline-chat-help" title="Show commands">?</button>
            <input type="text" id="lifeline-chat-input" aria-label="Type a command" placeholder="Type a command, or type help" list="lifeline-chat-command-list" autocomplete="off">
            <datalist id="lifeline-chat-command-list"></datalist>
            <button id="lifeline-chat-send-btn" type="button" aria-label="Send command">Go</button>
          </div>
        </div>
        ${stepsHTML}
      </div>
    </div>
  `;
}

function createResolvedSteps(rawStepsData) {
  const output = { ...(rawStepsData.steps || {}) };
  Object.entries(rawStepsData.steps || {}).forEach(([stepId, step]) => {
    (step.options || []).forEach((option, index) => {
      if (!option.next && Array.isArray(option.resources) && option.resources.length) {
        const generatedStepId = `${stepId}__resource__${index}`;
        option.next = generatedStepId;
        output[generatedStepId] = {
          message: option.label,
          resources: option.resources,
          back: stepId
        };
      }
    });
  });

  return output;
}

function buildStepMarkup(stepId, step, resourceData, startStep) {
  const messageId = `lifeline-step-${stepId}-label`;
  const optionMarkup = (step.options || [])
    .filter((option) => option.next)
    .map((option) => `<button type="button" class="lifeline-float-link" data-next="${option.next}">${option.label}</button>`)
    .join('');

  const resourcesMarkup = buildResourcesMarkup(step.resources || [], resourceData);
  const backStep = step.back || startStep;
  const backMarkup = stepId === startStep
    ? ''
    : `<button type="button" class="lifeline-float-back" data-next="${backStep}">Back to Start</button>`;

  return `
    <div class="lifeline-float-step${stepId === startStep ? ' active' : ''}" data-step="${stepId}" role="region" aria-labelledby="${messageId}">
      <p class="lifeline-float-message" id="${messageId}">${step.message || ''}</p>
      ${resourcesMarkup}
      ${optionMarkup}
      ${backMarkup}
    </div>
  `;
}

function buildResourcesMarkup(resourceRefs, resourceData) {
  const actions = resolveResources(resourceRefs, resourceData);
  if (!actions.length) {
    return '';
  }

  return actions
    .map((action) => {
      if (!action.href) {
        return `<button type="button" class="lifeline-float-link">${action.label}</button>`;
      }

      const externalAttrs = action.href.startsWith('http')
        ? ' target="_blank" rel="noopener noreferrer"'
        : '';
      return `<a class="lifeline-float-link" href="${action.href}"${externalAttrs}>${action.label}</a>`;
    })
    .join('');
}

function resolveResources(resourceRefs, resourceData) {
  const collected = [];

  resourceRefs.forEach((ref) => {
    const category = ref.category;
    const group = ref.group;
    const categoryData = resourceData[category] || {};
    const fallbackCategoryData = LIFELINE_RESOURCE_DEFAULTS[category] || {};

    const alias = (LIFELINE_GROUP_ALIASES[category] || {})[group];
    const resolvedGroup = categoryData[group] || categoryData[alias] || fallbackCategoryData[group];

    if (!resolvedGroup) {
      return;
    }

    const resources = resolvedGroup.resources || [];
    resources.forEach((item) => {
      if (item.type === 'group' && item.group) {
        const nestedGroup = categoryData[item.group];
        if (nestedGroup && Array.isArray(nestedGroup.resources)) {
          nestedGroup.resources.forEach((nested) => {
            collected.push(mapResourceItemToAction(nested));
          });
          return;
        }
      }
      collected.push(mapResourceItemToAction(item));
    });
  });

  return collected.filter(Boolean);
}

function mapResourceItemToAction(item) {
  if (!item) return null;

  if (item.type === 'link') {
    return { label: item.title, href: item.href };
  }

  if (item.type === 'national-resource' && item.id === '211') {
    return { label: 'Call 211 Community Resource Line', href: 'tel:211' };
  }

  if (item.id === '211') {
    return { label: 'Call 211 Community Resource Line', href: 'tel:211' };
  }

  if (item.type === 'category-link' && item.category === 'mental-health') {
    return { label: 'Open Mental Health Support', href: 'https://www.nami.org/support-education/' };
  }

  return { label: item.title || 'Open Resource', href: null };
}

function initFloatWidget(container, dismissAll, startStep) {
  const btn = container.querySelector('.lifeline-float-icon');
  const panel = container.querySelector('.lifeline-float-panel');
  const trail = container.querySelector('#lifeline-float-trail');
  const floatBubble = container.querySelector('#lifeline-float-bubble');
  const closePanelBtn = container.querySelector('#lifeline-float-panel-close-btn');
  const closeBubbleBtn = container.querySelector('#lifeline-float-bubble-dismiss-btn');
  const dismissAllBtn = container.querySelector('#lifeline-float-panel-dismiss-all-btn');
  const chatHistory = container.querySelector('#lifeline-chat-history');
  const chatSuggestions = container.querySelector('#lifeline-chat-suggestions');
  const chatInput = container.querySelector('#lifeline-chat-input');
  const chatSendBtn = container.querySelector('#lifeline-chat-send-btn');
  const chatCommandsBtn = container.querySelector('#lifeline-chat-commands-btn');
  const chatHelp = container.querySelector('#lifeline-chat-help');
  const chatCommandList = container.querySelector('#lifeline-chat-command-list');
  let lastAssistantMessage = '';
  let assistantMessageQueue = Promise.resolve();
  let assistantRunId = 0;

  panel?.classList.add('chat-mode');

  const restartTrailAnimation = () => {
    if (!trail || !trail.children.length) {
      return;
    }

    trail.classList.remove('is-visible');
    void trail.offsetWidth;
    trail.classList.add('is-visible');
  };

  const showStep = (stepId) => {
    container.querySelectorAll('.lifeline-float-step').forEach((step) => {
      step.classList.remove('active');
    });

    const nextStep = container.querySelector(`.lifeline-float-step[data-step="${stepId}"]`);
    if (nextStep) {
      nextStep.classList.add('active');
      const botMessage = nextStep.querySelector('.lifeline-float-message')?.textContent.trim();
      if (botMessage && chatHistory && botMessage !== lastAssistantMessage) {
        queueAssistantMessage(botMessage);
        lastAssistantMessage = botMessage;
      }
      refreshSuggestions(chatInput?.value || '');
      if (!chatHelp?.hasAttribute('hidden')) {
        renderHelp();
      }
    }
  };

  const appendChatMessage = (text, role) => {
    if (!chatHistory || !text) {
      return;
    }

    const messageElem = document.createElement('p');
    messageElem.className = `lifeline-chat-message lifeline-chat-message-${role}`;
    messageElem.textContent = text;
    chatHistory.appendChild(messageElem);
    chatHistory.scrollTop = chatHistory.scrollHeight;
    return messageElem;
  };

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const queueAssistantMessage = (text) => {
    assistantMessageQueue = assistantMessageQueue
      .then(() => appendAssistantMessageWithTyping(text, assistantRunId))
      .catch(() => {});
  };

  const appendAssistantMessageWithTyping = async (text, runId) => {
    if (!chatHistory || !text || runId !== assistantRunId) {
      return;
    }

    const thinkingElem = document.createElement('p');
    thinkingElem.className = 'lifeline-chat-message lifeline-chat-message-assistant lifeline-chat-thinking';
    thinkingElem.innerHTML = '<span class="lifeline-chat-thinking-dot"></span><span class="lifeline-chat-thinking-dot"></span><span class="lifeline-chat-thinking-dot"></span>';
    chatHistory.appendChild(thinkingElem);
    chatHistory.scrollTop = chatHistory.scrollHeight;

    await wait(550);
    if (runId !== assistantRunId) {
      thinkingElem.remove();
      return;
    }

    const messageElem = document.createElement('p');
    messageElem.className = 'lifeline-chat-message lifeline-chat-message-assistant';
    messageElem.textContent = '';
    thinkingElem.replaceWith(messageElem);

    const typeSpeed = 20;
    for (let index = 0; index < text.length; index += 1) {
      if (runId !== assistantRunId) {
        messageElem.remove();
        return;
      }

      messageElem.textContent += text.charAt(index);
      chatHistory.scrollTop = chatHistory.scrollHeight;
      await wait(typeSpeed);
    }
  };

  const normalizeText = (text) => (text || '').toLowerCase().trim().replace(/\s+/g, ' ');
  const escapeHTML = (text) => (text || '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

  const getActiveStep = () => panel.querySelector('.lifeline-float-step.active');

  const getAvailableCommands = () => {
    const activeStep = getActiveStep();
    if (!activeStep) {
      return [];
    }

    return Array.from(activeStep.querySelectorAll('.lifeline-float-link, .lifeline-float-back')).map((element) => ({
      label: element.textContent.trim(),
      next: element.getAttribute('data-next') || '',
      href: element.getAttribute('href') || ''
    }));
  };

  const renderHelp = () => {
    if (!chatHelp) {
      return;
    }

    const commands = getAvailableCommands();
    const commandItems = commands.length
      ? commands.map((command) => `<li>${escapeHTML(command.label)}</li>`).join('')
      : '<li>No commands available in this step.</li>';

    chatHelp.innerHTML = `
      <p><strong>Available Commands</strong></p>
      <ul>${commandItems}</ul>
      <p><strong>Utility Commands</strong>: help, commands, ?, restart, clear</p>
    `;
  };

  const setHelpVisible = (isVisible) => {
    if (!chatHelp || !chatCommandsBtn) {
      return;
    }

    if (isVisible) {
      renderHelp();
      chatHelp.removeAttribute('hidden');
      chatCommandsBtn.setAttribute('aria-expanded', 'true');
      return;
    }

    chatHelp.setAttribute('hidden', 'true');
    chatCommandsBtn.setAttribute('aria-expanded', 'false');
  };

  const executeCommand = (command, typedValue) => {
    const displayText = typedValue || command.label;
    if (displayText) {
      appendChatMessage(displayText, 'user');
    }

    if (command.next) {
      showStep(command.next);
      return;
    }

    if (!command.href) {
      return;
    }

    const isExternal = command.href.startsWith('http');
    if (isExternal) {
      window.open(command.href, '_blank', 'noopener,noreferrer');
      return;
    }

    window.location.href = command.href;
  };

  const refreshSuggestions = (query = '') => {
    if (!chatSuggestions || !chatCommandList) {
      return;
    }

    const commands = getAvailableCommands();
    const normalizedQuery = normalizeText(query);
    const filteredCommands = normalizedQuery
      ? commands.filter((command) => normalizeText(command.label).includes(normalizedQuery))
      : [];

    if (!normalizedQuery || !filteredCommands.length) {
      chatSuggestions.setAttribute('hidden', 'true');
    } else {
      chatSuggestions.removeAttribute('hidden');
    }

    chatSuggestions.innerHTML = '';
    filteredCommands.forEach((command) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'lifeline-chat-suggestion';
      chip.textContent = command.label;
      chip.addEventListener('click', () => {
        executeCommand(command, command.label);
        if (chatInput) {
          chatInput.value = '';
        }
        setHelpVisible(false);
      });
      chatSuggestions.appendChild(chip);
    });

    chatCommandList.innerHTML = commands
      .map((command) => `<option value="${escapeHTML(command.label)}"></option>`)
      .join('');
  };

  const runTypedCommand = () => {
    const value = chatInput?.value?.trim() || '';
    if (!value) {
      refreshSuggestions('');
      return;
    }

    const normalizedValue = normalizeText(value);
    if (['help', 'commands', '?'].includes(normalizedValue)) {
      setHelpVisible(true);
      appendChatMessage(value, 'user');
      queueAssistantMessage('Here are the commands available right now.');
      chatInput.value = '';
      refreshSuggestions('');
      return;
    }

    if (normalizedValue === 'clear') {
      if (chatHistory) {
        chatHistory.innerHTML = '';
      }
      assistantRunId += 1;
      assistantMessageQueue = Promise.resolve();
      chatInput.value = '';
      refreshSuggestions('');
      return;
    }

    if (normalizedValue === 'restart' || normalizedValue === 'start' || normalizedValue === 'home') {
      appendChatMessage(value, 'user');
      showStep(startStep);
      chatInput.value = '';
      setHelpVisible(false);
      return;
    }

    const commands = getAvailableCommands();
    const exactMatch = commands.find((command) => normalizeText(command.label) === normalizedValue);
    const partialMatch = commands.find((command) => normalizeText(command.label).includes(normalizedValue));
    const bestMatch = exactMatch || partialMatch;

    if (!bestMatch) {
      appendChatMessage(value, 'user');
      queueAssistantMessage('I could not match that command. Type help to see available options.');
      setHelpVisible(true);
      chatInput.value = '';
      refreshSuggestions('');
      return;
    }

    executeCommand(bestMatch, value);
    chatInput.value = '';
    setHelpVisible(false);
    refreshSuggestions('');
  };

  closePanelBtn.addEventListener('click', () => {
    panel.classList.remove('active');
    trail?.classList.remove('is-visible');
    panel.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
  });

  dismissAllBtn.addEventListener('click', dismissAll);

  btn.addEventListener('click', (event) => {
    event.stopPropagation();
    if (floatBubble) {
      floatBubble.style.display = 'none';
    }

    panel.classList.toggle('active');
    const isActive = panel.classList.contains('active');
    if (isActive) {
      restartTrailAnimation();
    } else {
      trail?.classList.remove('is-visible');
    }
    panel.setAttribute('aria-hidden', String(!isActive));
    btn.setAttribute('aria-expanded', String(isActive));
  });

  document.addEventListener('click', (event) => {
    if (!panel.contains(event.target) && !btn.contains(event.target)) {
      panel.classList.remove('active');
      trail?.classList.remove('is-visible');
      panel.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  panel.addEventListener('click', (event) => {
    const nextButton = event.target.closest('[data-next]');
    if (!nextButton) {
      return;
    }

    const nextStep = nextButton.getAttribute('data-next');
    showStep(nextStep);
  });

  closeBubbleBtn.addEventListener('click', () => {
    if (floatBubble) {
      floatBubble.style.display = 'none';
    }
  });

  chatInput?.addEventListener('input', (event) => {
    refreshSuggestions(event.target.value);
  });

  chatInput?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') {
      return;
    }

    event.preventDefault();
    runTypedCommand();
  });

  chatSendBtn?.addEventListener('click', runTypedCommand);

  chatCommandsBtn?.addEventListener('click', () => {
    const currentlyHidden = chatHelp?.hasAttribute('hidden');
    setHelpVisible(currentlyHidden);
  });

  runFloatBubbleAnimation(container);
  showStep(startStep);
  refreshSuggestions('');
}

function runFloatBubbleAnimation(container) {
  const bubble = container.querySelector('#lifeline-float-bubble');
  const messageElem = container.querySelector('#lifeline-float-bubble-message');
  if (!bubble || !messageElem) {
    return;
  }

  const messages = [
    'You do not have to struggle alone.',
    'Help is available 24/7.'
  ];

  const delayBeforeStart = 10000;
  const typeSpeed = 70;
  const backspaceSpeed = 70;
  const pauseAfterType = 2000;
  const pauseBetweenMessages = 1200;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const typeText = (text) => new Promise((resolve) => {
    messageElem.textContent = '';
    let index = 0;

    const step = () => {
      if (index < text.length) {
        messageElem.textContent += text.charAt(index++);
        setTimeout(step, typeSpeed);
      } else {
        setTimeout(resolve, pauseAfterType);
      }
    };

    step();
  });

  const backspaceText = () => new Promise((resolve) => {
    let text = messageElem.textContent;

    const step = () => {
      if (text.length > 0) {
        text = text.slice(0, -1);
        messageElem.textContent = text;
        setTimeout(step, backspaceSpeed);
      } else {
        resolve();
      }
    };

    step();
  });

  setTimeout(async () => {
    bubble.classList.add('show-intro');
    messageElem.textContent = '';

    for (const message of messages) {
      await typeText(message);
      await backspaceText();
      await wait(pauseBetweenMessages);
    }

    bubble.classList.remove('show-intro');
  }, delayBeforeStart);
}

function initBannerWidget(container, dismissAll) {
  const banner = container.querySelector('.lifeline-banner-main');
  const toggleBtn = container.querySelector('#lifeline-banner-hero-image');
  const expandBtn = container.querySelector('#lifeline-banner-expand-btn');
  const collapseBtn = container.querySelector('#lifeline-banner-collapse-btn');
  const dismissAllBtn = container.querySelector('#lifeline-banner-dismiss-all-btn');
  const idleTimeout = 3000;
  let idleTimer;

  function setExpanded() {
    banner.classList.add('expanded');
    banner.classList.remove('minimized', 'closed');
    toggleBtn.style.display = 'block';
    collapseBtn.style.display = 'block';
    expandBtn.style.display = 'none';
  }

  function setMinimized() {
    banner.classList.add('minimized');
    banner.classList.remove('expanded', 'closed');
    toggleBtn.style.display = 'block';
    collapseBtn.style.display = 'none';
    expandBtn.style.display = 'block';
  }

  function setClosed() {
    banner.classList.add('closed');
    banner.classList.remove('expanded', 'minimized');
    toggleBtn.style.display = 'block';
  }

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    if (!banner.classList.contains('closed')) {
      idleTimer = setTimeout(setClosed, idleTimeout);
    }
  }

  function onScroll() {
    if (!banner.classList.contains('closed')) {
      setClosed();
      clearTimeout(idleTimer);
    }
  }

  toggleBtn.addEventListener('click', () => {
    if (banner.classList.contains('expanded')) {
      setClosed();
    } else {
      setExpanded();
    }
    resetIdleTimer();
  });

  collapseBtn.addEventListener('click', () => {
    if (banner.classList.contains('expanded')) {
      setClosed();
    } else {
      setMinimized();
    }
    resetIdleTimer();
  });

  expandBtn.addEventListener('click', () => {
    if (banner.classList.contains('minimized')) {
      setExpanded();
    } else {
      setMinimized();
    }
    resetIdleTimer();
  });

  dismissAllBtn.addEventListener('click', dismissAll);

  ['mouseenter', 'mousemove', 'click', 'touchstart'].forEach((eventName) => {
    banner.addEventListener(eventName, resetIdleTimer);
  });

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(onScroll, 500);
  });

  setMinimized();
  resetIdleTimer();
}