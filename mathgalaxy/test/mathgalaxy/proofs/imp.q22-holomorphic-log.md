# 取对数导数的原函数再校准指数常数
`imp.q22-holomorphic-log` · 推出 · strong 边 · 根 `../`

`def.holomorphic-logarithm` 全纯对数 + `prop.holomorphic-primitive-criterion` 复原函数存在判据 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `thm.mvt` Lagrange 中值定理 → `prop.holomorphic-log-criterion` 全纯对数存在判据

由 `def.holomorphic-logarithm`，若 $h=e^L$，求导并除以 $h\ne0$ 得 $L'=h'/h$，故 1 推出 2。由 `thm.cauchy-higher-derivative`，$h'/h$ 全纯，因而连续。由 `prop.holomorphic-primitive-criterion`，2 与 3 等价。

若 $P'=h'/h$，则 $(h e^{-P})'=0$。沿区域内折线分段应用实部、虚部的一维中值定理，知 $h e^{-P}=c\ne0$ 为常数。由 `prop.complex-exp-polar`，存在 $b\in\mathbb C$ 使 $e^b=c$。于是 $L=P+b$ 满足 $e^L=h$，完成 2 推出 1。

若 $D$ 单连通，由 `thm.cauchy-goursat` 对全纯的 $h'/h$ 应用 Cauchy 积分定理，条件 3 成立。
