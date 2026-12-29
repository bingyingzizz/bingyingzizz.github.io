# Cauchy–Riemann 方程　`thm.cauchy-riemann`　·　续页（第 2 页）
[在星图里打开](../#n=thm.cauchy-riemann)　·　第 1 页 [nodes/thm.cauchy-riemann.md](./thm.cauchy-riemann.md)

## 陈述（续）
$f = u + iv$ 复可微，当且仅当它实可微、且两个偏导满足一对很具体的方程 —— 已知实可微后，只需检验这两个等式。

设 $\Omega$ 是平面区域，$f = u + iv: \Omega \to \mathbb{C}$，$z_0 \in \Omega$。以下三条等价：

**(i)** $f$ 在 $z_0$ 复可微；

**(ii)** $f$ 在 $z_0$ 实可微，且

$$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x};$$

**(iii)** $f$ 在 $z_0$ 实可微，且 $\dfrac{\partial f}{\partial \bar z}(z_0) = 0$。

三者成立时 $f'(z_0) = \dfrac{\partial f}{\partial z}(z_0) = \dfrac{\partial u}{\partial x}(z_0) + i\,\dfrac{\partial v}{\partial x}(z_0)$。

> 续见 [nodes/thm.cauchy-riemann.3.md](./thm.cauchy-riemann.3.md)
