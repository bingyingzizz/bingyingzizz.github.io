# Stokes 定理　`thm.stokes`　·　说明
根 `../`

在正向区间 $[0,1]$ 上，$\omega=f$ 是零次形式，$\mathrm d\omega=f'(x)\,\mathrm dx$，故 $\int_0^1f'(x)\,\mathrm dx=f(1)-f(0)$。紧致流形上紧支条件自动满足。

**相关公式的精确范围。** 上述区间情形与光滑函数的 `thm.ftc-riemann-part2` 一致；在正维紧致定向黎曼流形上对光滑向量场 $X$ 取 $\omega=\iota_X\mathrm dV_g$，由散度的外微分刻画与诱导边界定向，得到 `thm.divergence-theorem` 的公式（零维退化情形单独理解）。参数域为带角的方块或单形时，不能把它无条件当作普通光滑带边流形；对应的拉回、各面符号及线性延拓见 `lem.single-cube-stokes`、`thm.stokes-chain` 和 `lem.simplex-stokes` 的独立参数域证明。奇异链允许退化和自交，不等同于嵌入的定向区域。这里的紧致弱正则版本仍要求内部为 $C^1$、外微分绝对可积及到边界连续，不能只假设形式连续。
