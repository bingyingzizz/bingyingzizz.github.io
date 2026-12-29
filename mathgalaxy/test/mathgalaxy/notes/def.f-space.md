# F 空间与 Fréchet 空间　`def.f-space`　·　说明
根 `../`

这里采用 Rudin 的术语，不把任意可度量化空间的某个不相容完备距离当作 F 空间条件。Banach 空间的范数距离正是这样的距离，且其开球凸，故是 Fréchet 空间。`def.quasi-norm` 中的 $p$-Banach 空间是 F 空间：$d(x,y)=N(x-y)^p$ 完备且平移不变；加法由 $p$ 次三角条件连续，而对 $x_m\to x$、$\lambda_m\to\lambda$，有 $N(\lambda_mx_m-\lambda x)^p\le |\lambda_m|^pN(x_m-x)^p+|\lambda_m-\lambda|^pN(x)^p\to0$，故数乘联合连续。它未必局部凸，见 `def.locally-convex-space`。一般的 `thm.open-mapping-f-space` 和 `thm.closed-graph-f-space` 用 F 空间条件就够了。
