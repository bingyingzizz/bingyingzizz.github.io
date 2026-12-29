# imp.universal-coefficients · implication · draft translation

**Step 1: Splitting the complex.** The module $B_{n-1}$ is free. By `ax.choice`, simultaneously choose a preimage under $d_n$ for each basis element in every degree, then extend linearly to split the first sequence. This gives $s_{n} : B_{n-1}\to C_{n}$ satisfying $d_{n}s_{n} = \mathrm{id}$; set $B_{n-1}' := s_{n}(B_{n-1})\cong B_{n-1}$. Then $C_{n} = Z_{n}\oplus B_{n-1}'$, and $d_{n}$ vanishes on $Z_{n}$ and maps $B_{n-1}'$ isomorphically onto $B_{n-1}\subseteq Z_{n-1}$. Thus $C$ is, as a complex, the direct sum $C = \bigoplus_{m} K^{(m)}$, where $K^{(m)}$ is the two-term complex
$$B_m\xrightarrow{\ i_m\ }Z_m,\qquad \deg(B_m)=m+1,\quad\deg(Z_m)=m.$$

> continued in proofs/imp.universal-coefficients.en.4.md
