# 用逆映射的原像检验连续性
`imp.homeomorphism-criteria` · 推出 · strong 边 · 根 `../`

`def.homeomorphism` 同胚 + `def.continuous-map` 连续映射 + `def.open-map` 开映射 + `def.closed-map` 闭映射 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.homeomorphism-criteria` 连续双射的同胚判据

逆映射下 $A\subseteq X$ 的原像就是 $f(A)$。故逆映射连续恰好要求开集的像开，即 $f$ 是开映射。双射满足 $f(X\setminus A)=Y\setminus f(A)$，故这又等价于闭集的像闭，即 $f$ 是闭映射。若 $X$ 紧且 $Y$ 为 Hausdorff 空间，则由 `prop.compact-hausdorff-closed-map`，$f$ 是闭映射，因而是同胚。
