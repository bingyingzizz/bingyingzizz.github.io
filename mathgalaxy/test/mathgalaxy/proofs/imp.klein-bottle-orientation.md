# 由正方形配边判定定向性
`imp.klein-bottle-orientation` · 推出 · strong 边 · 根 `../`

`ex.klein-bottle` 克莱因瓶 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `prop.klein-bottle-orientation` 克莱因瓶的闭性与定向性

从左下角起沿正方形边界逆时针走，记水平同向配对为 $a$，竖边以右边向上为 $b$。上边读作 $a^{-1}$；由于左、右边反向配对，左边向下读作 $b$。因此边界字为 $aba^{-1}b$。定义中的四条边全部逐对识别，满足 `prop.polygon-surface-orientation` 的假设，故商为闭曲面。两次出现的 $b$ 都是正指数，不满足每对边在边界行进方向上反向识别的条件，所以 $K$ 不可定向。
