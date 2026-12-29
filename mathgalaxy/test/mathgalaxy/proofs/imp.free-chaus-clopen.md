# 延拓特征函数，再用闭开邻域区分点
`imp.free-chaus-clopen` · 推出 · strong 边 · 根 `../`

`prop.free-chaus-universal` 自由紧空间的延拓与生成 + `def.hausdorff` Hausdorff 空间 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.clopen` 闭开集 + `def.cardinal` 基数 + `def.power-set` 幂集 𝒫(X) → `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界

由 `prop.free-chaus-universal`，$A$ 的特征函数唯一延拓为 $\beta I$ 到离散二点空间的连续映射。值为一的纤维 $U$ 闭开，且 $U\cap I=A$。对任一闭开集 $V$，因 $I$ 稠密且 $V$ 开，$V\cap I$ 在 $V$ 中稠密。又 $V$ 闭，故 $V=\overline{V\cap I}$。特别地 $U=\overline A$。

> 续见 proofs/imp.free-chaus-clopen.2.md
