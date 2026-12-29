# 对关系子模取适配基，再由逐层维数恢复不变因子
`imp.pid-fg-module-structure` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基 + `thm.first-iso-module` 模的第一同构定理 + `prop.isomorphism-dimension` 同构的维数判据 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.pid-prime-maximal` PID 的非零素理想是极大理想 + `prop.prime-ideal` 素理想与极大理想 → `thm.pid-fg-module-structure` PID 上有限生成模的结构

对循环商 $R/(d)$，写 $d=p^eu$，其中 $p\nmid u$。由唯一分解，$d\mid p^jx$ 当且仅当 $u p^{\max(e-j,0)}\mid x$。若 $e<j$，再乘 $p^{j-1}$ 即得零。若 $e\ge j$，所得子模由 $up^{e-1}$ 的陪集生成，消去它的系数恰为 $(p)$，故贡献一维。于是 $c_j(p)$ 就是有多少个 $d_i$ 被 $p^j$ 整除。

> 续见 proofs/imp.pid-fg-module-structure.8.md
