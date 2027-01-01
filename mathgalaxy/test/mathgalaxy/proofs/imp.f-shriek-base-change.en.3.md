# imp.f-shriek-base-change · implication · stale translation

写 $P=P_0\otimes_{R_0}R$。上述消解的各项在 $R_0$ 上平坦，故张量到 $R$ 后的正次数同调正是 $\operatorname{Tor}^{R_0}_i(A_0,R)$。假设保证它们消失，所以得到 $A$ 在 $P$ 上的有界有限投射消解。这一步不能只凭任意底环上的有限平坦维数得出。

**闭浸入。** 对 $i:P\twoheadrightarrow A$，由 `prop.solid-shriek-laws` 的固有情形，紧支撑推前是限制标量，其右伴随用内部导出 Hom 把 $M$ 送到 $\underline{\operatorname{RHom}}_P(A,M)$。对有限自由模，对偶后张量与取 Hom 的比较就是有限直和的恒等式。取直和因子，再对有界消解逐项应用，就得到
$$i^!M\simeq\underline{\operatorname{RHom}}_P(A,P)\otimes^L_{A_\blacksquare}i^*M.$$
比较由求值给出，故与 $A$ 的作用相容。有限投射模的对偶与扩张标量交换，而平坦基变换保持该消解正合，所以基变换比较也是同构。

> continued in proofs/imp.f-shriek-base-change.en.4.md
