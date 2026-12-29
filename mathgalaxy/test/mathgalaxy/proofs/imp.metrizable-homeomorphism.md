# 沿同胚拉回距离
`imp.metrizable-homeomorphism` · 推出 · strong 边 · 根 `../`

`def.metrizable` 可度量化空间 + `def.homeomorphism` 同胚 + `def.metric-space` 距离空间 → `prop.metrizable-homeomorphism` 可度量化的同胚判据

若有相容度量，取恒等映射即可。反之，给定同胚 $h:X\to(Y,d)$，令 $r(x,y)=d(h(x),h(y))$。由 $h$ 单射得正定性，其余度量公理由 $d$ 直接继承。每个 $r$ 球是对应 $d$ 球的原像；由 $h$ 是同胚，这些原像构成 $X$ 原拓扑的一组基。
