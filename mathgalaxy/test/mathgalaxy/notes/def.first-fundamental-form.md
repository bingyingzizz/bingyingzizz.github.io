# 第一基本形式　`def.first-fundamental-form`　·　说明
根 `../`

这里 $\mathrm{d}r$ 是欧氏空间上的全微分。$I$ 是 $\mathbb{R}^{3}$ 的内积沿 $r$ 的**拉回**：$\mathrm{d}r$ 把参数域的切向量送进切平面，再用 $\mathbb{R}^{3}$ 的内积量。所以 $I$ 决定长度与内蕴几何，但一般不能单独确定曲面在环境空间中的弯曲方式，后者还涉及第二基本形式。

坐标公式与定向的关系见 `prop.first-form-coordinates`。

📌 例：半径 $R$ 的圆柱用 $r(u,v) = (R\cos u, R\sin u, v)$ 参数化时 $\mathrm{I} = R^{2}\mathrm{d}u^{2} + \mathrm{d}v^{2}$（$E = R^{2}$、$F = 0$、$G = 1$），于是 $K = 0$（见 `ex.cylinder-first-form`）。
