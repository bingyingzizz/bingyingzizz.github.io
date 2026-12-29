# 共轭一张球极坐标卡使换图双全纯
`imp.sphere2-orientable` · 推出 · strong 边 · 根 `../`

`prop.sphere-manifold` 单位球面的流形结构 + `prop.sphere-atlas` 球面的球极图册 + `lem.biholomorphic-orientation` 双全纯换图保持局部定向 + `def.topological-orientability` 拓扑可定向性 → `prop.sphere2-orientable` 二维球面可定向

由 `prop.sphere-manifold` 取二维流形，在 `prop.sphere-atlas` 的两张卡中把平面识别为复平面。原换图 $z\mapsto z/|z|^2=1/\bar z$。将第二张坐标卡复合复共轭后，换图和逆换图均为 $z\mapsto1/z$，在去心复平面全纯。由 `lem.biholomorphic-orientation` 换图保持局部定向，满足 `def.topological-orientability`。
