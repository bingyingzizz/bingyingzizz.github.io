# Borel σ-代数　`def.borel`　·　说明
根 `../`

开集、闭集、可数个开集之交（$G_\delta$）和可数个闭集之并（$F_\sigma$）都是 Borel 集，因为 $\sigma$-代数对取补、可数并和可数交封闭，见 `prop.set-class-properties`。

开集族一般对取补不封闭，因而不是 $\sigma$-代数。

实轴上也可用半开区间生成，见 `prop.borel-half-open`。

**特例关系。** 由 `prop.generated-classes-minimal`，将生成族取为拓扑 $\tau$ 时，$\mathcal M(\tau)$ 本身是包含全体开集的最小 `def.sigma-algebra`，故 Borel $\sigma$-代数确为 $\sigma$-代数的特例；并非任意 $\sigma$-代数都是给定拓扑的 Borel $\sigma$-代数。
