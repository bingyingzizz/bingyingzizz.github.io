# 用接缝的反向半图卡拼接
`imp.mobius-band-manifold-boundary` · 推出 · strong 边 · 根 `../`

`def.mobius-band` 莫比乌斯带 + `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商 + `def.topological-manifold-with-boundary` 带边拓扑流形 + `prop.topological-manifold-boundary` 带边拓扑流形的内在边界 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `prop.mobius-band-manifold-boundary` 莫比乌斯带的流形结构与边界

避开左、右接缝的点直接用矩形内的欧氏图卡或上、下边的半平面图卡。接缝附近对 $t_0\in[0,1]$，取 $|s|<\varepsilon$、$u$ 在 $t_0$ 的小相对开邻域内；当 $s\le0$ 映到商点 $[1+s,1-u]$，当 $s\ge0$ 映到 $[s,u]$。在 $s=0$ 按原识别相等，连续性由两半带的拼合给出。该映射是到开像的同胚：其逆分别由右、左两片的原坐标给出，在接缝相容；开像的原像为两片饱和相对开邻域。若 $u$ 近端点0或1，这是半平面相对开图卡；否则为平面开图卡。紧性使图卡覆盖可缩为有限

> 续见 proofs/imp.mobius-band-manifold-boundary.3.md
