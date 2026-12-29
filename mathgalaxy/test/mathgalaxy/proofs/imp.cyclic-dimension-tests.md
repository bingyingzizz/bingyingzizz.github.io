# 移到一次后用理想检验
`imp.cyclic-dimension-tests` · 推出 · strong 边 · 根 `../`

`thm.baer-criterion` 内射的理想判据 + `thm.lambek` 只需有限生成理想 + `thm.mod-enough-injectives` 足够多内射对象 + `thm.mod-enough-projectives` 足够多投射对象 + `prop.id-vanishing` 内射维数与消失 + `prop.flat-dimension-tor` 平坦维数的挠积判据 + `thm.ext-balanced` 扩展群的双边算法 + `prop.dimension-shift` 维数转移 + `prop.tor-opposite` 反环上的挠积换序 → `prop.cyclic-dimension-tests` 循环模检测维数

由 `thm.mod-enough-injectives` 取 $M$ 的内射消解，记 $C_0=M$，$C_{k+1}=I^k/C_k$。由 `thm.ext-balanced`，截取从 $I^n$ 开始的尾部即得 $\operatorname{Ext}^{n+1}_R(R/J,M)\cong\operatorname{Ext}^1_R(R/J,C_n)$。后者是 $\operatorname{Hom}_R(R,C_n)\to\operatorname{Hom}_R(J,C_n)$ 的余核，因为将 $J$ 的投射消解接到 $R\to R/J$ 左端后，一次闭元恰为经 $J$ 分解的映射。故对所有 $J$ 消失等价于 $C_n$ 内射（`thm.baer-criterion`），此时截断即得长度至多 $n$ 

> 续见 proofs/imp.cyclic-dimension-tests.2.md
