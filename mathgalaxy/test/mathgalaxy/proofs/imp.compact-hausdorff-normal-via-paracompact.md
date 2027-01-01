# 使用仿紧 Hausdorff 空间的正规性
`imp.compact-hausdorff-normal-via-paracompact` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.paracompact` 仿紧空间 + `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `def.hausdorff` Hausdorff 空间 → `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规

由 `def.compact`，紧空间中任一开覆盖有有限子覆盖；有限开族局部有限，且子覆盖也是原覆盖的开加细。因此由 `def.paracompact`，紧空间仿紧。若原空间也是 Hausdorff，便满足 `thm.paracompact-hausdorff-normal` 的全部假设，直接得到正规性。
