# imp.mf-bracket-properties · implication · draft translation

$$[X,Y]f = \sum_{i,j}\Bigl(X^{j}\partial_{j}\bigl(Y^{i}\partial_{i}f\bigr) - Y^{i}\partial_{i}\bigl(X^{j}\partial_{j}f\bigr)\Bigr).$$

Upon expansion the second-derivative terms are $X^{j}Y^{i}\,\partial_{j}\partial_{i}f$ and $-Y^{i}X^{j}\,\partial_{i}\partial_{j}f$. Since $f$ is smooth, `thm.mixed-partials` implies that mixed second partial derivatives commute; thus these terms cancel for each pair $i,j$. In the remaining first-derivative terms from the second expression, interchange the names of the summation indices to obtain

$$[X,Y]f = \sum_{i}\Bigl(\sum_{j}\bigl(X^{j}\partial_{j}Y^{i} - Y^{j}\partial_{j}X^{i}\bigr)\Bigr)\partial_{i}f .$$

> continued in proofs/imp.mf-bracket-properties.en.4.md
