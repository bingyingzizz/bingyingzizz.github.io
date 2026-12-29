# 逐一比较两个维数的有限上界
`imp.character-dual-dimensions` · 推出 · strong 边 · 根 `../`

`prop.character-cogenerator` 特征标分离点 + `prop.character-tor-ext` 挠积的特征对偶 + `prop.character-ext-tor` 有限自由消解与特征对偶 + `prop.flat-dimension-tor` 平坦维数的挠积判据 + `prop.tor-opposite` 反环上的挠积换序 + `prop.id-vanishing` 内射维数与消失 + `prop.cyclic-dimension-tests` 循环模检测维数 → `prop.character-dual-dimensions` 特征对偶与维数

固定 $n\ge0$。由 `prop.character-cogenerator`，阿贝尔群为零当且仅当它的特征对偶为零。由 `prop.character-tor-ext`，对所有右模 $A$ 和 $i>n$，$\operatorname{Tor}_i^R(A,M)$ 与 $\operatorname{Ext}^i_{R^{\mathrm{op}}}(A,M^+)$ 同时消失。把 $M$ 看成右 $R^{\mathrm{op}}$-模并应用 `prop.flat-dimension-tor`，$\operatorname{fd}_R M\le n$ 当且仅当对所有这样的 $A$ 和 $i>n$ 有 $\operatorname{Tor}_i^{R^{\mathrm{op}}}(M,A)=0$。由 `prop.tor-opposite`，这个群自然同构于 $\operatorname{Tor}_i^R(A,M)$。另一侧用

> 续见 proofs/imp.character-dual-dimensions.2.md
