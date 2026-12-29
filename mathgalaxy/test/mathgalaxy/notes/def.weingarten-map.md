# Weingarten 变换　`def.weingarten-map`　·　说明
根 `../`

$W$ 描述沿切方向运动时单位法向变化的快慢。以 `ex.sphere-curvature` 中半径 $a$ 的球面为例，外法向是 $n=r/a$，于是 $W=-\mathrm{id}/a$。把 $n$ 换成 $-n$，$W$ 也随之变号。由形算子的主方向可计算任意方向的法曲率，见曲面论的 Euler 公式。

在切向量空间上，**第三基本形式**记作 $III(X,Y)=\langle W(X),W(Y)\rangle$。它是 Gauss 映射把球面度量拉回得到的对称半正定形式，而不一定是内积：$W$ 有非零核时第三基本形式退化。
