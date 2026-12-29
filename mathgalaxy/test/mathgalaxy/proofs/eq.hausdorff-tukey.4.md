# Hausdorff 极大原理 $\iff$ Tukey 引理
`eq.hausdorff-tukey` · 等价 · strong 边 · 根 `../`

`thm.hausdorff` Hausdorff 极大原理 → `lem.tukey` Tukey 引理

3. **$M \supseteq C_{0}$**：$(M \cup C_{0}) \cup C_{0} = M \cup C_{0}$ 是链，故 $M \cup C_{0} \in \mathcal{C}_{0}$，由极大性 $M \cup C_{0} = M$。

4. **$M$ 是 $P$ 的极大链**：$M = M \cup C_{0}$ 是链。若链 $M^{\prime} \supset M$，则 $M^{\prime} \supseteq C_{0}$，$M^{\prime} \cup C_{0} = M^{\prime}$ 是链，故 $M^{\prime} \in \mathcal{C}_{0}$，与 $M$ 的极大性矛盾。于是 $M$ 是包含 $C_{0}$ 的极大链，这就是 Hausdorff 极大原理。∎

> 极大链的并给出有限特征族中的极大元。反向应用时，要对所有能与给定链合成链的子集检验有限特征。
