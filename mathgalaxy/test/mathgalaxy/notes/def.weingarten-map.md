# Weingarten 变换　`def.weingarten-map`　·　说明
根 `../`

$W$ 描述沿切方向运动时单位法向变化的快慢。以 `ex.sphere-curvature` 中半径 $a$ 的球面为例，外法向是 $n=r/a$，于是 $W=-\mathrm{id}/a$。把 $n$ 换成 $-n$，$W$ 也随之变号。由形算子的主方向可计算任意方向的法曲率，见曲面论的 Euler 公式。

**良定义。** 由 $\langle n,n\rangle=1$ 得 $\langle\mathrm dn_p(\xi),n\rangle=0$，故 $\mathrm dn_p(\xi)$ 落在切向量空间中；又 $\mathrm dr_p$ 是 $T_pU$ 到切向量空间的线性同构，所以上式唯一确定 $W$。推导见 `prop.weingarten-self-adjoint`。

在切向量空间上，**第三基本形式**记作 $III(X,Y)=\langle W(X),W(Y)\rangle$。它是 Gauss 映射 $n$ 把单位球面度量拉回得到的形式：用 $\mathrm dr_p$ 等同切空间后，由 $\mathrm dn_p(\xi)=-W(\mathrm dr_p(\xi))$ 得 $III=n^*g_{S^2}$。它是对称半正定形式，但不一定是内积：当 $W$ 有非零核，即 $\det W=0$ 时，第三基本形式退化。
