# 先取拓扑不交并，再作 Stone–Čech 反射
`imp.coproduct-chaus` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `def.product` 积 / 余积 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.coproduct-chaus` 紧 Hausdorff 空间的余积

**泛性质。** 设 $Z$ 是紧 Hausdorff 空间。按不交并拓扑，一族连续映射 $f_a:S_a\to Z$ 唯一地拼成连续映射 $f:X\to Z$，因为任意开集的原像在每个分支上都开。由 `prop.chaus-reflective`，存在唯一的连续映射 $\widehat f:\beta X\to Z$ 使 $\widehat f e_X=f$。因此 $\beta X$ 连同各映射 $S_a\hookrightarrow X\to\beta X$ 满足 $\mathbf{CHaus}$ 中余积的泛性质。

> 续见 proofs/imp.coproduct-chaus.2.md
