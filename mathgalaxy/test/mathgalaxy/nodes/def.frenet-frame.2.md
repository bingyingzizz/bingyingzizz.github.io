# 曲率与挠率　`def.frenet-frame`　·　续页（第 2 页）
[在星图里打开](../#n=def.frenet-frame)　·　第 1 页 [nodes/def.frenet-frame.md](./def.frenet-frame.md)

## 陈述（续）
设 $\gamma:I\to\mathbb R^3$ 是以弧长 $s$ 参数化的 $C^2$ 曲线。令 $T=\gamma'$ 为单位切向量，定义**曲率** $\kappa=\lVert T'\rVert$。在 $\kappa>0$ 处定义**主法向量**和**副法向量**
$$N=T'/\kappa,\qquad B=T\times N.$$
由 $\langle T,T\rangle=1$ 得 $T'\perp T$，故 $(T,N,B)$ 是正向标准正交标架，称为 **Frenet 标架**。经过 $\gamma(s)$ 且由 $T,N$ 张成的平面称为密切平面。

若在所论区间上 $\kappa>0$ 且 $N\in C^1$，则 $B\in C^1$。定义**挠率**
$$\tau=-\langle B',N\rangle.$$
对一般的 $C^2$ 正则曲线，沿参数递增的方向取弧长参数 $s(t)$，把单位速曲线在 $s(t)$ 处的曲率，以及在有定义处的 Frenet 标架和挠率，称为原曲线在 $t$ 处的相应量。由 `prop.unit-speed-parametrization`，这样的弧长参数只相差常数，所以结果与量弧长的起点无关。

> 续见 [nodes/def.frenet-frame.3.md](./def.frenet-frame.3.md)
