# 重排有限求和并识别平均算子的核
`imp.group-average-projection` · 推出 · strong 边 · 根 `../`

`def.invariant-functor` 不变量函子 + `def.coinvariant-functor` 余不变量 + `prop.group-ring-action` 群模与群环模的对应 + `prop.quotient-module-universal` 商模的泛性质 → `prop.group-average-projection` 群平均投影（Reynolds 算子）

左乘或右乘任何 $h\in G$ 都置换求和指标，因此 $hP_M=P_M=P_Mh$。标量作用与求和交换，故 $P_M$ 是 $R[G]$-模同态。每个平均值不变，每个不变量在平均后不动，故 $P_M^2=P_M$ 且 $\operatorname{im}P_M=M^G$。

对每个 $g,m$，$P_M(gm-m)=0$，所以 $J_M\subseteq\ker P_M$。反过来，
$$m-P_Mm=|G|^{-1}\sum_{g\in G}(m-gm)\in J_M,$$
所以 $\ker P_M\subseteq J_M$。每个 $m$ 唯一分解为 $P_Mm+(m-P_Mm)$：两项分别在不变量与 $J_M$ 中，交为零。由商模泛性质，$P_M$ 经余不变量诱导同构 $M_G\to M^G$，逆由包含再取商给出。对 $R[G]$-线性 $f:M\to N$，逐项计算得到 $fP_M=P_Nf$；于是投影与同构均自然。
