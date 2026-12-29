# 由平行四边形法则计算中点到原点的距离
`imp.hilbert-parallelogram-convex` · 推出 · strong 边 · 根 `../`

`thm.parallelogram-inner-product` 平行四边形法则 → `thm.hilbert-uniformly-convex` Hilbert 空间一致凸

若 $\|x\|=\|y\|=1$ 且 $\|x-y\|\ge\varepsilon$，平行四边形法则给出

$$\left\|\frac{x+y}{2}\right\|^2=1-\frac{\|x-y\|^2}{4}\le 1-\frac{\varepsilon^2}{4}.$$

开方即得所需上界 $1-\delta$。
