# 用自身拉回和对偶方块检验消去律
`imp.preserves-fibered-products-mono` · 推出 · strong 边 · 根 `../`

`prop.mono-pullback` 单态射的自拉回判据 + `def.preserves-limit` 保极限的函子 → `prop.preserves-fibered-products-mono` 保纤维积 ⟹ 保单态射

若 $f:Y\to X$ 单，则由自拉回判据，两腿为 $1_Y$ 的锥是 $f$ 沿自身的拉回。保拉回的函子把它送到两腿为 $1_{F(Y)}$ 的拉回，故再用同一判据得 $F(f)$ 单。取反范畴即得推出与满态射的结论。
