# 紧参数空间会迫使所有自映射在端点一致连续
`imp.chaus-not-topos` · 推出 · strong 边 · 根 `../`

`def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `ex.chaus-not-topos` 紧 Hausdorff 空间范畴不是拓扑斯

预拓扑斯的断言见 `def.chaus-pretopos`。由 Heine–Borel 定理，闭区间 $I$ 是紧 Hausdorff 空间。若 $\mathbf{CHaus}$ 是拓扑斯，按 `prop.topos-cartesian-closed` 必有指数对象 $E=I^I$。取单点空间作参数，指数对象的泛性质说明每个连续自映射 $f:I\to I$ 都有一个参数 $e\in E$ 使 $f(t)=\operatorname{ev}(e,t)$。

> 续见 proofs/imp.chaus-not-topos.2.md
