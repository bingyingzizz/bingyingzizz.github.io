# Schwarz–Pick 取 $z_{0} = 0$、$f(0) = 0$ 就是 Schwarz 引理
`imp.derived-schwarz-from-pick` · 推出 · strong 边 · 根 `../`

`thm.schwarz-pick` Schwarz–Pick 定理 → `lem.schwarz` Schwarz 引理

**等号情形。** Pick 说「某个 $z \ne z_{0}$ 或导数处取等号 $\iff$ $f$ 是 $\mathbb{D}$ 的分式线性自同构」。

固定原点的分式线性自同构可写成 $f(z)=cz/(1+bz)$。对它和它的逆映射分别应用前面的估计，得 $|f(z)|=|z|$，故每个非零内点都满足 $|1+bz|=|c|$。令 $z$ 趋零得 $|c|=1$；若 $b\ne0$，取充分小的正数 $t$ 和 $z=t/b$ 即矛盾。故 $b=0$，映射是旋转。反之旋转显然取等号。

故等号成立 $\iff$ $f$ 是旋转 —— 正是引理的 (3)。

∎

> Schwarz–Pick 定理在基点为原点且映射固定原点时给出 Schwarz 引理。反向可用 Schwarz 引理和圆盘自同构证明 Schwarz–Pick 定理（见 `imp.schwarz-pick`）。
