# 对关系子模取适配基，再由逐层维数恢复不变因子
`imp.pid-fg-module-structure` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基 + `thm.first-iso-module` 模的第一同构定理 + `prop.isomorphism-dimension` 同构的维数判据 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.pid-prime-maximal` PID 的非零素理想是极大理想 + `prop.prime-ideal` 素理想与极大理想 → `thm.pid-fg-module-structure` PID 上有限生成模的结构

，
$$M\cong R^n/L\cong R^{n-\ell}\oplus\bigoplus_{i=1}^\ell R/(a_i).$$
在基 $(y_i)$ 下，将前 $\ell$ 个坐标分别模去 $(a_i)$，后面的坐标不变。所得映射满射，核恰为 $L$，故得到第二个同构。删去单位对应的零商即得所需整除链。每个剩余循环商中，$1$ 的陪集非零且被相应的 $a_i$ 消去，因而是非零挠元。整环中非零标量不能消去任何非

> 续见 proofs/imp.pid-fg-module-structure.3.md
