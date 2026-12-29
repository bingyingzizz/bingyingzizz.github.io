# 对角化构造与自伴乘积的唯一性
`imp.pseudoinverse-svd` · 推出 · strong 边 · 根 `../`

`def.pseudoinverse` 伪逆 + `thm.svd` 奇异值分解 + `prop.conjugate-transpose-laws` 共轭转置的运算律 → `prop.pseudoinverse-svd` 伪逆的存在唯一性

由奇异值分解写 $A=U\Sigma V^{\dagger}$，令 $B=V\Sigma^+U^{\dagger}$。则 $AB$ 与 $BA$ 分别是 $U$ 和 $V$ 对只有零、一的实对角矩阵作酉相似变换所得，因此都自伴。逐个对角元相乘得 $\Sigma\Sigma^+\Sigma=\Sigma$ 和 $\Sigma^+\Sigma\Sigma^+=\Sigma^+$，故 $ABA=A$ 且 $BAB=B$，包括零矩阵情形。

若 $C$ 也满足四式，则 $(AB)(AC)=AC$，$(AC)(AB)=AB$。由共轭转置的运算律，第一式取共轭转置后为 $(AC)(AB)=AC$，与第二式比较得 $AC=AB$。同理，由 $ACA=A$ 和 $ABA=A$ 分别得 $(BA)(CA)=BA$ 和 $(CA)(BA)=CA$。对前一式取共轭转置，再与后一式比较得 $BA=CA$。所以 $B=BAB=CAB=CAC=C$。可逆时逆矩阵直接满足四式。
