# 按中心的阶分情况归纳
`imp.sylow-2` · 推出 · strong 边 · 根 `../`

`thm.class-equation` 类方程 + `prop.centralizer-subgroup` 中心化子是子群 + `prop.cauchy-group-order` Cauchy 素数阶元素定理 + `prop.cyclic-model` 循环子群与元素的阶 + `def.normal-subgroup` 正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `thm.subgroup-correspondence` 子群对应定理 + `thm.lagrange` Lagrange 定理 → `prop.sylow-existence` Sylow 子群的存在性

若 $p\nmid |Z(G)|$，类方程左边被 $p$ 整除，而中心项不被 $p$ 整除，故至少有一个非中心元 $x$ 满足 $p\nmid [G:C_G(x)]$。由 Lagrange 定理，$|G|=[G:C_G(x)]\,|C_G(x)|$，故 $|C_G(x)|$ 中 $p$ 的指数仍为 $a$。因为 $x$ 不在中心，$C_G(x)$ 是真子群，对它用归纳假设即得结论。

> 设有限群 $G$ 的阶为 $p^a m$，其中 $p$ 为素数，$a$ 为非负整数，$m$ 为正整数，且 $p\nmid m$。对每个满足 $0\le i\le a$ 的整数 $i$，都有一个阶为 $p^i$ 的子群。取 $i=a$ 就得到 Sylow $p$-子群。
