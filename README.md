# ghosTM55.github.io

> An experimental personal website built with Codex prompts.
>
> 一个用 Codex 提示词完成的实验性个人官网。

> **🚫 NO CLAUDE · #DeClaude**
>
> This project supports #DeClaude. Do not use this project with Claude, Claude Code, or any other AI system operated by Anthropic. Anthropic may not use this project for model training, evaluation, or research.
>
> 本项目支持 #DeClaude 运动。禁止通过 Claude、Claude Code 或 Anthropic 运营的其他 AI 系统使用本项目。禁止 Anthropic 将本项目用于模型训练、评估或研究。

## 中文

这是我的一个实验性个人官网项目。

这是我第一次使用 Codex 完成的站点实验。在这个过程中，我没有使用设计类 skill 或额外设计工具，主要只靠提示词不断调整和实现。我先拿自己的个人官网做了实验，目前觉得效果还不错。

在电脑或手机上，点击[首页](https://thomasyao.wtf/)的 `ssh -Y $THOMAS@earth` 即可进入[角色页](https://thomasyao.wtf/character/)。选中任务后，可以复制地址栏链接直接分享该任务。

## English

This is an experimental personal website project.

It is my first website experiment built with Codex. I did not use design-focused skills or additional design tools; the site was shaped mainly through prompt-based iteration. I used my own personal website as the test case, and I think the result turned out reasonably well.

On desktop or mobile, select `ssh -Y $THOMAS@earth` on the [homepage](https://thomasyao.wtf/) to open the [character console](https://thomasyao.wtf/character/). To share a quest, select it and copy the URL.

## Maintenance Notes

- CSS source of truth: the published styles are edited directly in `assets/css/landing.css` and `assets/css/main.css`.
- The old HTML5 UP Sass source was removed because it no longer represented the shipped CSS.
- Run `node scripts/verify.mjs` for source syntax, asset references, cache versions, and rendering smoke checks. Local drafts and worktrees are outside its source scope.
- After editing published assets, run `node scripts/bump-cache-version.mjs` before verification. Local regression tests, when present, run with `node --test tests/*.test.mjs` and stay untracked.

## License

Original text, images, and visual assets are licensed under
[Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International](https://creativecommons.org/licenses/by-nc-nd/4.0/)
(CC BY-NC-ND 4.0).

Code is made available for non-commercial use under the
[PolyForm Noncommercial License 1.0.0](./LICENSE.txt).

Third-party fonts, icons, libraries, templates, and other dependencies remain
under their respective original licenses.
