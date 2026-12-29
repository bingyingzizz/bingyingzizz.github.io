# 内积的正定性 $\implies$ Cauchy–Schwarz
`imp.cauchy-schwarz` · 推出 · strong 边 · 根 `../`

`def.inner-product` 内积 + `def.induced-norm` 诱导范数与距离 → `thm.cauchy-schwarz` Cauchy–Schwarz 不等式

若 $v = 0$，两端都为 $0$，且 $u, v$ 线性相关。设 $v \ne 0$。内积对第一变元线性、对第二变元共轭线性，故对 $t \in K$
$$0 \le \|u - t v\|^{2} = \|u\|^{2} - \bar{t}\,\langle u, v\rangle - t\,\overline{\langle u, v\rangle} + |t|^{2}\|v\|^{2}.$$
取 $t := \dfrac{\langle u, v \rangle}{\|v\|^{2}}$。后三项依次为 $-\dfrac{|\langle u,v\rangle|^{2}}{\|v\|^{2}}$、$-\dfrac{|\langle u,v\rangle|^{2}}{\|v\|^{2}}$、$+\dfrac{|\langle u,v\rangle|^{2}}{\|v\|^{2}}$，所以
$$0 \le \|u - tv\|^{2} = \|u\|^{2} - \frac{|\langle u, v\rangle|^{2}}{\|v\|^{2}},$$
即 

> 续见 proofs/imp.cauchy-schwarz.2.md
