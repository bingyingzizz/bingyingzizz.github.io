# 比较对象与态射
`imp.slice-cartesian` · 推出 · strong 边 · 根 `../`

`prop.yoneda-embedding` 米田嵌入 + `def.comma-category` 逗号范畴 + `def.slice-category` 切片范畴 + `def.fibered-product` 纤维积 / 纤维余积 + `lem.yoneda` 米田引理 + `def.presheaf-cat` 预层范畴 → `prop.slice-cartesian` 切片范畴是拉回

拉回中的态射由 $f:X\to X'$ 和以 $h_f$ 为底的交换三角形给出，即 $\alpha=\alpha'\circ h_f$。由米田双射，这恰等价于 $s=T(f)(s')$。这一交换三角形也正是逗号范畴的态射条件。两方向均保留底箭头，故保持恒等与复合，给出与 $\mathcal C/T$ 的同构，并与方块的两投影相容。由 `prop.yoneda-embedding`，上边全忠实，因为每个 $h_X\to h_{X'}$ 都唯一来自一个 $f$。任一定义域可表示的箭头 $P\to T$ 可沿同构 $h_X\to P$ 预合成为箭头 $h_X\to T$，二者在切片中同构。
