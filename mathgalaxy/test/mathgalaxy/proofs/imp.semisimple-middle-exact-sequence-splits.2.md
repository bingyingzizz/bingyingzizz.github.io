# 补模引理（Zorn，和映射单射）与像引理
`imp.semisimple-middle-exact-sequence-splits` · 推出 · strong 边 · 根 `../`

`def.semisimple-module` 半单模 + `def.simple-module` 单模 + `def.module-internal-direct-sum` 模的内直和 + `def.submodule` 子模 + `def.module-hom` 模同态 + `def.exact-sequence` 一般正合列 + `def.split-exact` 分裂短正合列 + `lem.zorn` Zorn 引理 → `prop.semisimple-middle-exact-sequence-splits` 中间项半单的短正合列分裂

* $\emptyset\in\mathcal J$：$\tau_\emptyset$ 是 $N\hookrightarrow M$ 的包含，单射。
* 非空链 $\{J_\alpha\}$ 的并 $J^*$ 可采：$\ker\tau_{J^*}$ 的元素 $(n,(x_j))$ 只有有限多个非零 $x_j$，其支撑含于某个 $J_\alpha$，故属于 $\ker\tau_{J_\alpha}=0$。
* 由 `lem.zorn` 有极大元 $J$。令 $C=\sum_{j\in J}S_j$。$\tau_J$ 单射给出：$N\cap C=0$（若 $n=\sum x_j\in N\cap C$，则 $(n,(-x_j))\in\ker\tau_J$，故 $n=0$），且 $C=\bigoplus_{j\in J}S_j$。
* 对 $i\in I$，$S_i\cap(N+C)$ 是单

> 续见 proofs/imp.semisimple-middle-exact-sequence-splits.3.md
