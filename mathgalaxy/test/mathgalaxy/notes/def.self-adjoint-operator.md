# 自伴算子　`def.self-adjoint-operator`　·　说明
根 `../`

自伴性取决于所选的内积。例如 $\mathbb R^2$ 上的 $T(x_1,x_2)=(x_2,x_1)$ 对标准内积自伴。改用内积 $\langle x,y\rangle'=x_1y_1+2x_2y_2$，取 $x=(1,0)$、$y=(0,1)$，则 $\langle Tx,y\rangle'=2$ 而 $\langle x,Ty\rangle'=1$。

有限维时，自伴算子在标准正交基下的矩阵是实对称矩阵或 Hermite 矩阵。实情形的对角化见 `thm.spectral-theorem`，复情形见 `cor.spectral-normal`。

定义中的等式保证伴随存在且恰为 $T$，所以 $T^{\ast}T=TT^{\ast}$，即正规。这里只讨论全域算子；对仅定义在稠密真子空间的算子，形式上的对称性不足以断言自伴，必须比较伴随的定义域。
