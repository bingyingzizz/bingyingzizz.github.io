# 指数加法公式和逆函数的差商
`imp.real-exp-log` · 推出 · strong 边 · 根 `../`

`def.log-function` 对数函数与 e + `prop.exp-real-range` 实指数函数的单调性与值域 + `prop.exp-properties` 指数函数的加法公式与复导数 + `thm.monotone-inverse` 反函数连续 + `prop.limit-arithmetic` 极限的四则运算与保序性 → `prop.log-properties` 实对数的乘积公式与导数

由 `prop.exp-real-range`，实指数函数是从 $\mathbb R$ 到正实轴的连续严格递增双射。由 `def.log-function` 和 `thm.monotone-inverse`，其反函数 $\log$ 在正实轴上连续。

给定 $x,y>0$，由 `prop.exp-properties` 得 $\exp(\log x+\log y)=xy=\exp(\log(xy))$。由单射性得 $\log(xy)=\log x+\log y$。

固定 $x>0$，记 $u=\log x$，对 $0<|h|<x$ 令 $v=\log(x+h)$。当 $h\to0$ 时，$v\to u$ 且 $v\ne u$。指数函数在 $u$ 处的导数为 $\exp u=x>0$，故可用 `prop.limit-arithmetic` 对差商取倒数，得到
$$\frac{\log(x+h)-\log x}{h}=\left(\frac{\exp v-\exp u}{v-u}\right)^{-1}\longrightarrow\frac1x.$$
