# 用分割的首段估计两端极限
`imp.nbv-variation-tail` · 推出 · strong 边 · 根 `../`

`prop.variation-additive` 全变差的区间可加性 → `lem.nbv-variation` 全变差的规范有界变差性质

固定 $x$，取以 $x$ 为终点、变差和大于 $T_F(x)-\varepsilon$ 的分割，记起点为 $a$。任意以 $a$ 为终点的分割可接在其前，故 $T_F(y)\le T_F(a)\le\varepsilon$ 对 $y\le a$ 成立。于是 $T_F(-\infty)=0$。

若 $F$ 右连续，取 $b>x$ 充分近使 $|F(t)-F(x)|<\varepsilon$ 对 $x<t\le b$ 成立。任一 $[x,b]$ 分割的首段终点记为 $t$。首段变差小于 $\varepsilon$，余下的变差和不超过 $T_F(b)-T_F(t)\le T_F(b)-T_F(x+)$。取上确界得 $T_F(b)-T_F(x)\le\varepsilon+T_F(b)-T_F(x+)$。消去 $T_F(b)$ 并令 $\varepsilon\downarrow0$，即得右连续。
