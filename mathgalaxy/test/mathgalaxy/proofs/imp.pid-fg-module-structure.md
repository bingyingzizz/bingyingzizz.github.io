# 对关系子模取适配基，再由逐层维数恢复不变因子
`imp.pid-fg-module-structure` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基 + `thm.first-iso-module` 模的第一同构定理 + `prop.isomorphism-dimension` 同构的维数判据 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.pid-prime-maximal` PID 的非零素理想是极大理想 + `prop.prime-ideal` 素理想与极大理想 → `thm.pid-fg-module-structure` PID 上有限生成模的结构

**存在性。** 取 $M$ 的一组生成元 $m_1,\ldots,m_n$。由标准自由模的泛性质，将 $R^n$ 的第 $i$ 个标准基向量送到 $m_i$，得到模同态 $R^n\to M$。像包含所有生成元，故它是满射。记核为 $L$。由子模的适配基定理，存在 $R^n$ 的基 $y_1,\ldots,y_n$，使 $L$ 有基 $a_1y_1,\ldots,a_\ell y_\ell$，其中 $a_1\mid\cdots\mid a_\ell$。由模的第一同构定理

> 续见 proofs/imp.pid-fg-module-structure.2.md
