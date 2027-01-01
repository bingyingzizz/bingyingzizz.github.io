# 逐一比较两个维数的有限上界
`imp.character-dual-dimensions` · 推出 · strong 边 · 根 `../`

`prop.character-cogenerator` 特征标分离点 + `prop.character-tor-ext` 挠积的特征对偶 + `prop.character-ext-tor` 有限自由消解与特征对偶 + `prop.flat-dimension-tor` 平坦维数的挠积判据 + `prop.tor-opposite` 反环上的挠积换序 + `prop.id-vanishing` 内射维数与消失 + `prop.cyclic-dimension-tests` 循环模检测维数 → `prop.character-dual-dimensions` 特征对偶与维数

若 $R$ 左 Noether，每个 $R/J$ 是有限生成左模。由 `prop.character-ext-tor`，$\operatorname{Ext}^{n+1}_R(R/J,M)$ 与 $\operatorname{Tor}_{n+1}^R(M^+,R/J)$ 同时消失。遍历左理想并用 `prop.cyclic-dimension-tests` 即得第二对维数也同时至多 $n$。两次比较均对所有 $n$ 成立，因而包括无穷的情形。
