# imp.k-bounded-completion
`imp.k-bounded-completion` · 推出 · strong 边 · 根 `../`

`def.semi-normed-ab-group` 半范数阿贝尔群 + `def.complete` 完备 + `def.k-bounded-exact` K-有界正合 → `lem.k-bounded-completion` K-有界正合在完备化下不变

先取零半范数子群之商；有界微分下降，商范数等于原半范数，且商映射满，故定义中的量词与不等式等价。此后视原群为稠密保范子群，延拓微分仍记 $d$。正向：给 $s\in\widehat M^n$ 与 $\varepsilon>0$，取 $t\in M^n$ 使 $\|s-t\|\le\varepsilon/(2(1+K\|d^n\|))$，再取 $s'\in M^{n+1}$ 使 $\|t-d^{n+1}s'\|\le K\|d^nt\|+\varepsilon/2$。三角不等式给出

$$\|s-d^{n+1}s'\|\le K\|d^ns\|+(1+K\|d^n\|)\|s-t\|+\varepsilon/2\le K\|d^ns\|+\varepsilon.$$

反向：给 $s\in M^n$，在完备化中取 $t'\in\widehat M^{n+1}$ 使 $\|s-d^{n+1}t'\|\le K\|d^ns\|+\varepsilon/2$，再取 $s'\in M^{n+1}$ 使 $\|s'-t'\|\le\varepsilon/(2(1+\|d^{n+1}\|))$。由三角不等式及有界性得所需不等式。
