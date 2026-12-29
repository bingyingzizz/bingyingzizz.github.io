# 移到一次后用理想检验
`imp.cyclic-dimension-tests` · 推出 · strong 边 · 根 `../`

`thm.baer-criterion` 内射的理想判据 + `thm.lambek` 只需有限生成理想 + `thm.mod-enough-injectives` 足够多内射对象 + `thm.mod-enough-projectives` 足够多投射对象 + `prop.id-vanishing` 内射维数与消失 + `prop.flat-dimension-tor` 平坦维数的挠积判据 + `thm.ext-balanced` 扩展群的双边算法 + `prop.dimension-shift` 维数转移 + `prop.tor-opposite` 反环上的挠积换序 → `prop.cyclic-dimension-tests` 循环模检测维数

由 `thm.mod-enough-projectives` 在反环上取 $A$ 的右模投射消解，记第 $n$ 个合冲为 $K_n$，$K_0=A$。由 `prop.dimension-shift`，待验群为 $\operatorname{Tor}_1^R(K_n,R/J)$。由 `prop.tor-opposite`，交换两个变量并换到反环时挠积自然同构，故 `thm.lambek` 在反环上说明对有限生成左理想的消失等价于 $K_n$ 平坦。此时截断给出平坦消解。反向由 `prop.flat-dimension-tor` 成立。
