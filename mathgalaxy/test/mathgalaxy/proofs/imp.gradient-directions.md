# 梯度与最速上升方向
`imp.gradient-directions` · 推出 · strong 边 · 根 `../`

`def.gradient` 梯度 + `prop.differential-directions` 全微分决定方向导数 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.chain-rule-multi` 多元链式法则 → `prop.gradient-directions` 梯度与最速上升方向

按标准基展开 $v$，由 `prop.differential-directions` 知 $Df(a)e_j=\partial_j f(a)$。因而 $D_vf(a)=Df(a)v=\sum_jv_j\partial_jf(a)$，这正是偏导数组成的列向量与 $v$ 的内积。若另一个向量也给出同样的内积，依次取 $v=e_j$ 即知其各坐标相同。Cauchy–Schwarz 不等式给出单位向量上的上界 $\|\nabla f(a)\|$。梯度非零时，记归一化梯度为 $u$。则 $u$ 达到上界，且任一达到上界的单位向量 $v$ 都满足 $\|u-v\|^2=2-2\langle u,v\rangle=0$。梯度为零时所有单位向量都达到上界。

若 $\gamma(0)=a$ 且 $f\circ\gamma$ 恒定，链式法则给出 $0=(f\circ\gamma)'(0)=\langle\nabla f(a),\gamma'(0)\rangle$。
