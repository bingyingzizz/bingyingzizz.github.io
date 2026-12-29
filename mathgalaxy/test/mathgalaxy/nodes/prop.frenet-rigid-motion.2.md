# 曲率与挠率的刚体运动不变性　`prop.frenet-rigid-motion`　·　续页（第 2 页）
[在星图里打开](../#n=prop.frenet-rigid-motion)　·　第 1 页 [nodes/prop.frenet-rigid-motion.md](./prop.frenet-rigid-motion.md)

## 陈述（续）
设 $F(x)=Rx+b$，其中 $R$ 是三阶正交矩阵，$b\in\mathbb R^3$。设 $\gamma:I\to\mathbb R^3$ 是单位速 $C^2$ 曲线。

1. $F\circ\gamma$ 也是单位速 $C^2$ 曲线，曲率与 $\gamma$ 相同。
2. 若 $\gamma$ 的曲率处处为正，Frenet 标架为 $(T,N,B)$，则 $F\circ\gamma$ 的 Frenet 标架为 $(RT,RN,(\det R)RB)$。
3. 若还有 $N\in C^1$，$\gamma$ 的挠率为 $\tau$，则 $F\circ\gamma$ 的挠率为 $(\det R)\tau$。

因此在挠率有定义时，保向刚体运动（$\det R=1$）保持曲率和挠率，反向等距（$\det R=-1$）保持曲率而使挠率变号。

> 续见 [nodes/prop.frenet-rigid-motion.3.md](./prop.frenet-rigid-motion.3.md)
