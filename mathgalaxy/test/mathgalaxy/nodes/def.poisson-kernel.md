# Poisson 核　`def.poisson-kernel`
圆盘的 Poisson 核
layer 20 · 定义 · 调和函数 · 复变函数
[在星图里打开](../#n=def.poisson-kernel)　·　[节点索引](../index.md)

相关性质与结果 · [Poisson 核的基本性质](./prop.poisson-kernel-properties.md)

设 $r > 0$，$z \in \mathbb{C}$ 满足 $|z| < r$，$\theta$ 为实数。半径为 $r$ 的圆盘的 **Poisson 核**是

$$P_r(z, \theta) := \frac{r^2 - |z|^2}{|r e^{i\theta} - z|^2}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.poisson-kernel.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.poisson-kernel.3.md)

refs: Ahlfors, Complex Analysis, 3rd ed. (1979), Ch. 4 §6.3, Theorem 22, pp. 166–168

## 说明
因 $|z|<r$，分母不为零。$z=0$ 时核恒为一。

取 $z=\rho e^{i\varphi}$，$0\le\rho<r$，核在 $\theta=\varphi$ 处的值是 $(r+\rho)/(r-\rho)$，当 $\rho\to r$ 时趋于无穷。核的正性、归一性和在其余方向上的衰减见 `prop.poisson-kernel-properties`。

引用：`def.poisson-kernel`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
