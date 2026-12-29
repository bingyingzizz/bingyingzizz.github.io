# Cauchy–Riemann 方程　`thm.cauchy-riemann`　·　说明
根 `../`

任意实线性映射 $\mathbb C\to\mathbb C$ 唯一写成 $h\mapsto Ah+B\bar h$。Cauchy–Riemann 方程恰好消去反线性项 $B\bar h$。

仅有偏导数满足方程还不够。设 $f(x+iy)=\sqrt{|xy|}$。在原点四个实偏导都为零，沿实轴差商为零；沿 $h=t(1+i)$ 差商为 $|t|/(t(1+i))$，两侧符号相反。故它在原点不复可微，也不实可微。

复可微映射的实 Jacobi 行列式等于复导数模平方，见 `prop.holomorphic-real-jacobian`。
