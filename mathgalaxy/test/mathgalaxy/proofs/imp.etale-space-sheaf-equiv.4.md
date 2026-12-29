# 用截面的芽构造开片，再由开片恢复截面
`imp.etale-space-sheaf-equiv` · 推出 · strong 边 · 根 `../`

`def.etale-space` 局部同胚空间 + `prop.topology-basis-criterion` 拓扑基的生成判据 + `prop.stalk-separated` 茎与分离预层 + `thm.sheaf-descent` 层的下降条件 + `thm.giraud` Giraud 定理 + `def.stalk` 茎与芽 → `prop.etale-space-sheaf-equiv` 层与局部同胚空间的等价

**恢复空间。** 将截面芽 $s_x$ 送到 $s(x)$。每点处都有投影的局部逆，故此映射满。若两个截面在 $x$ 处同值，利用连续性缩小定义域，使它们都落入该值所在的同一局部同胚开片内。二者在那里都是投影的逆，故同芽。所得双射把局部逆的芽图同胚地映到相应开片，这些片覆盖全空间，故为同胚。取值与后复合相容，给出另一自然同构。

最后，$X$ 的开集组成小景，由 Giraud 定理，小景上的层范畴是 Grothendieck 拓扑斯，等价的 $\mathbf{Et}(X)$ 也是如此。
