# 由满射的像原像等式检验商拓扑
`imp.open-or-closed-surjection-quotient` · 推出 · strong 边 · 根 `../`

`def.quotient-topology` 商拓扑 + `def.continuous-map` 连续映射 + `def.open-map` 开映射 + `def.closed-map` 闭映射 + `prop.image-preimage-laws` 像与原像的包含判据 → `prop.open-or-closed-surjection-quotient` 开或闭的连续满射是商映射

由连续性，任意开集的原像开，任意闭集的原像闭。由 `prop.image-preimage-laws`，满射满足 $f(f^{-1}(A))=A$（$A\subseteq Y$）。若 $f$ 开，取任意 $V\subseteq Y$ 且 $f^{-1}(V)$ 开，则 $V=f(f^{-1}(V))$ 开。若 $f$ 闭，取任意 $F\subseteq Y$ 且 $f^{-1}(F)$ 闭，则 $F=f(f^{-1}(F))$ 闭；取补即得原像开则原集开。两种情形均由 `def.quotient-topology` 得商映射。
