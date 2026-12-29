# 切片景上的直和公式
`imp.abelian-slice-sums` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `prop.slice-topos` 切片拓扑斯 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 → `prop.abelian-slice-adjunction` 切片上的正合左伴随

由 Giraud 定理取小景表示。按切片拓扑斯的景表示，切片景的对象为 $(U,s)$，其中 $s\in X(U)$，覆盖由基底诱导。逆像把阿贝尔层 $A$ 送到 $(U,s)\mapsto A(U)$。对切片阿贝尔层 $B$，令
$$P_B(U)=\bigoplus_{s\in X(U)}B(U,s).$$
限制到 $V\to U$ 时，将每个分量限制到相应的 $s|_V$ 分量。同一指标收到的各项相加，每个元素只有有限个非零分量，故该规则与复合相容。预层同态 $P_B\to A$ 等价于与限制相容的同态族 $B(U,s)\to A(U)$，也就是 $B\to j_X^{-1}A$。由阿贝尔层化的伴随，$j_{X!}B$ 可取为层化 $aP_B$，所得对应对 $A,B$ 均自然。

> 续见 proofs/imp.abelian-slice-sums.2.md
