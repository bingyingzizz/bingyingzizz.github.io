# 先取拓扑不交并，再作 Stone–Čech 反射
`imp.coproduct-chaus` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `def.product` 积 / 余积 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.coproduct-chaus` 紧 Hausdorff 空间的余积

**有限多个分支非空。** $X$ 的任一开覆盖在每个非空分支上都有有限子覆盖，合起来仍有限，所以 $X$ 紧。两点在同一分支时用该分支的 Hausdorff 性分离，分属两支时用这两支本身分离。故 $X$ 是紧 Hausdorff 空间，由 `prop.chaus-reflective`，$e_X$ 是同胚。空族对应空空间。

> 续见 proofs/imp.coproduct-chaus.3.md
