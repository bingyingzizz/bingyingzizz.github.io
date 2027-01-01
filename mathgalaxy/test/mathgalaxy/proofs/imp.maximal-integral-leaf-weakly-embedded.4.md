# 用叶的第二可数性与横向坐标像的连通性
`imp.maximal-integral-leaf-weakly-embedded` · 推出 · strong 边 · 根 `../`

`thm.frobenius` Frobenius 定理 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `def.smooth-map` 光滑映射 + `def.connected` 连通与连通分量 + `def.second-countable` 第二可数空间 → `lem.maximal-integral-leaf-weakly-embedded` 极大积分叶的弱嵌入性质

零时这也显然成立。于是 $f(U)$ 落在单张积分片中，在叶的积分片图卡下，因子映射的坐标就是原映射的前 $k$ 个光滑坐标，故因子映射在 $U$ 上光滑。任意 $y$ 均如此；由于 $i$ 单射，因子映射在集合层面已唯一。

> 设光滑流形 $M$ 上的光滑常秩切分布 $\mathcal D$ 对合，$i:H\hookrightarrow M$ 是任一极大连通积分叶，带有积分片构造的固有光滑结构。对任意光滑流形 $N$ 和光滑映射 $f:N\to M$，若 $f(N)\subseteq i(H)$，则存在唯一光滑映射 $\bar f:N\to H$ 使 $i\circ\bar f=f$。
