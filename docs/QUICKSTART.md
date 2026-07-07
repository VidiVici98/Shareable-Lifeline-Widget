# Shareable Lifeline Widget Quickstart

This widget is now JSON-driven.

The JavaScript bundle renders widget UI from JSON files in `data/` instead of fetching raw HTML files from `widget/`.

## 1. Add CSS + JS

```html
<!DOCTYPE html>
<html lang="en">
	<head>
		<meta charset="UTF-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">
		<link rel="stylesheet" href="/assets/css/shareable-lifeline-widget-bundle.css">
	</head>
	<body>
		<div id="lifeline-float-widget-container"></div>
		<div id="lifeline-banner-widget-container"></div>

		<script src="/assets/js/shareable-lifeline-widget-bundle.js"></script>
	</body>
</html>
```

## 2. Keep Data Folder Available

The bundle fetches JSON from:

- `data/steps.json`
- `data/homelessness/resources.json`
- `data/domestic-violence/resources.json`
- `data/mental-health/resources.json`
- `data/substance-abuse/resources.json`

If your deployment changes folder locations, keep the same relative structure from where the JS bundle is served.

## 3. Configure Decision Tree In `data/steps.json`

Top-level format:

```json
{
	"version": "1.0",
	"startStep": "start",
	"steps": {
		"start": {
			"message": "Question shown to user",
			"options": [
				{ "label": "Go to another step", "next": "step-id" },
				{
					"label": "Open resources directly",
					"resources": [
						{ "category": "homelessness", "group": "food" }
					]
				}
			]
		}
	}
}
```

Step fields:

- `message`: main copy shown in panel.
- `options`: array of choices.
- `resources`: optional resource groups shown immediately in that step.
- `back`: optional explicit step to return to; defaults to `startStep`.

Option fields:

- `label`: button text.
- `next`: step id to navigate to.
- `resources`: resource groups to show (if provided without `next`, the renderer auto-creates a resource view step).

## 4. Configure Resource Catalogs

Each category JSON file maps groups to content blocks.

Example (`data/homelessness/resources.json`):

```json
{
	"food-assistance": {
		"title": "Food Assistance",
		"description": "Find meals and groceries.",
		"resources": [
			{ "id": "food-pantries", "title": "Food Pantries", "type": "directory" }
		]
	}
}
```

Supported resource item behavior:

- `type: "link"` with `href`: rendered as clickable action.
- `id: "211"` or `type: "national-resource"` + `id: "211"`: rendered as `tel:211` call action.
- `type: "group"` with `group`: expands nested resources from the same category.
- Unknown types: rendered as non-navigating action labels.

## 5. Defaults And Fallbacks

The bundle includes fallback resources for:

- `mental-health`
- `domestic-violence`
- `substance-abuse`
- `homelessness` key groups

If a category file is empty or missing a referenced group, fallback resources are used when possible so the widget still works.

## 6. Migration Notes

- Old path (removed): fetch widget markup from `widget/*.html`.
- New path: render banner + float widgets in JS from JSON data.
- Existing container IDs are unchanged:
	- `lifeline-float-widget-container`
	- `lifeline-banner-widget-container`

## 7. Local Verification Checklist

- Page loads with no fetch 404 errors for `data/*.json`.
- Float button opens panel and step navigation works.
- Any step with `resources` renders actions.
- Banner auto-minimize/expand/collapse behavior still works.
- Dismiss-all hides both widgets.
