# 对数与幂的分支　`def.logarithm-branch`　·　续页（第 2 页）
[在星图里打开](../#n=def.logarithm-branch)　·　第 1 页 [nodes/def.logarithm-branch.md](./def.logarithm-branch.md)

## 陈述（续）
复对数有无穷多个值，两两差 $2\pi i$ 的整数倍；把虚部限制在 $(-\pi, \pi]$ 就得到主值。幂函数用 $e^{\alpha \log z}$ 定义，挑哪个对数分支就得到哪个幂分支。

**复对数**（多值）：

$$\log z := \ln|z| + i(\arg z + 2k\pi), \qquad k \in \mathbb{Z}.$$

**主值**对每个 $z\ne0$ 取 $\operatorname{Arg} z\in(-\pi,\pi]$。限制到 $\mathbb C\setminus(-\infty,0]$ 后，辐角落在 $(-\pi,\pi)$ 内，得到全纯的**主支**（见 `prop.exp-local-inverse`）

$$\operatorname{Log} z := \ln|z| + i\operatorname{Arg} z.$$

**复幂**：对 $\alpha \in \mathbb{C}$，

$$z^{\alpha} := e^{\alpha \log z},$$

即 $z^{\alpha} = e^{\alpha \ln|z|}\, e^{i\alpha(\arg z + 2k\pi)}$，$k \in \mathbb{Z}$。
取主值对数得到**主值幂** $z^{\alpha} = e^{\alpha \operatorname{Log} z}$，它在 $\mathbb{C} \setminus (-\infty, 0]$ 上全纯。

> 续见 [nodes/def.logarithm-branch.3.md](./def.logarithm-branch.3.md)
