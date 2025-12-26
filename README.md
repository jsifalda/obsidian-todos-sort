# Todos Sort Plugin

_A plugin for [Obsidian](https://obsidian.md) that sorts todos by completion status within a note._

**Ever wanted to sort your todos by completion status when you open a note? Well, this Obsidian plugin is here to help you! This plugin automatically sorts todos in your notes based on their completion status, making it easier to manage and prioritise your tasks (only on file open - not for every single note edit)**

[Check demo video](https://github.com/user-attachments/assets/d5db6f7e-3840-415f-8206-f22fa82c75fe)

## Features

- **Automatic Sorting**: Automatically sorts todos in your notes whenever a file is opened.
- **Four-Tier Priority System**: Sorts tasks by status: incomplete → in-progress → completed → canceled.
- **Customizable Sort Order**: Choose whether completed tasks appear at the top or bottom of your list.
- **Efficient Performance**: Optimized to handle large notes with minimal performance impact.
- **User-Friendly Settings**: Easily configure the plugin settings through the Obsidian settings tab.

## Task Status Priority

The plugin recognizes four different task statuses and sorts them accordingly:

| Status      | Syntax          | Description                                             |
| ----------- | --------------- | ------------------------------------------------------- |
| Incomplete  | `- [ ]`         | Tasks not yet started (space character)                 |
| In-Progress | `- [/]` `- [!]` | Tasks in progress (any character except space, x, or -) |
| Completed   | `- [x]`         | Finished tasks                                          |
| Canceled    | `- [-]`         | Canceled/abandoned tasks                                |

## Example

Click any checkbox to toggle it and switch Obsidian Tab (or close the file):

```markdown
- [x] Update portfolio website
- [ ] Schedule dentist appointment
- [/] Review project proposal (in progress)
- [-] Old task (canceled)
- [ ] Buy groceries
```

With **Completed at bottom** (default), becomes:

```markdown
- [ ] Schedule dentist appointment ← Incomplete tasks first
- [ ] Buy groceries
- [/] Review project proposal (in progress) ← In-progress tasks
- [x] Update portfolio website ← Completed tasks
- [-] Old task (canceled) ← Canceled tasks last
```

## Installation

1. Browse to the "Community Plugins" section in your Obsidian settings.
2. Search for "Todos Sort".
3. Click "Install", then "Enable".

(Or install plugin directly from this link: [Todos Sort](https://dub.sh/snQwj1Y))

## Usage

Once installed and enabled, the plugin will automatically sort todos in your notes based on the selected sort order. You can configure the sort order in the plugin settings:

1. Open the Obsidian settings.
2. Navigate to the "Todos Sort" tab.
3. Choose your preferred sort order:
   - **Completed at top**: Completed tasks will appear at the top of the list.
   - **Completed at bottom**: Completed tasks will appear at the bottom of the list.

## Development

To contribute to the development of this plugin, follow these steps:

1. Clone the repository: `git clone https://github.com/jsifalda/obsidian-todos-sort.git`
2. Install dependencies: `yarn install`
3. Build the plugin: `yarn run build`
4. Test your changes: `yarn run test`

## Release Process

To release a new version of the plugin:

1. Make and commit your changes.
2. Tag the release: `git tag x.x.x`
3. Push the tags: `git push origin --tags`

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

## Support the Project

If you find this plugin valuable, consider supporting its development, because it helps me a lot!

<a href="https://jsifalda.link/59DgNi0" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>

Follow me on X/Twitter [@jsifalda](https://dub.sh/I5tFaqk) for updates and announcements!
Your support helps maintain and improve this plugin. Every contribution is appreciated and makes a difference. Thank you for your support!

## Acknowledgments

- Developed by [@jsifalda](https://dub.sh/I5tFaqk) (forked version of [Ryan Gomba](https://github.com/ryangomba/obsidian-todo-sort))
- Inspired by the need for better task management within Obsidian notes.

---

[![wakatime](https://wakatime.com/badge/user/15205825-ea5c-4bdc-94ae-b2f25e876c76/project/797cd96f-afab-4338-806d-5b0e2905733f.svg)](https://wakatime.com/badge/user/15205825-ea5c-4bdc-94ae-b2f25e876c76/project/797cd96f-afab-4338-806d-5b0e2905733f)

![](https://www.mypi.one/webhook/5030d064-5a55-4dd8-9025-ac08e8fd7414/obsidian-todos-sort-plugin-readme)
