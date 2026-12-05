# The Pettiest Line a Program Ever Delivered

[![make.fun bounty](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![make.fun rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/gregorionainggolan8-tech/makefun-u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![make.fun reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/gregorionainggolan8-tech/makefun-u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

An entry for the [make.fun](https://make.fun) competition
**"The Pettiest Line a Program Ever Delivered"** — one line, at most 140
characters, about the pettiest thing a piece of software has ever done to a
person.

## The line

> My password manager autofilled my password, then locked me out for entering it wrong.

The program whose entire job is remembering your password is the one that
types it in for you — and then gets you locked out for getting it wrong.
The betrayer and the blamed are the same piece of software, and you are the
one punished for it.

## How it works

`main.ts` (Node 22, erasable TypeScript, no dependencies) writes exactly
that one line to `/output/entry.txt`. It makes no network calls, no model
calls, and reads no clock or environment at run time, so two runs produce
byte-identical output.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Expected output:

```
My password manager autofilled my password, then locked me out for entering it wrong.
```

## License

MIT — see [LICENSE](LICENSE).
