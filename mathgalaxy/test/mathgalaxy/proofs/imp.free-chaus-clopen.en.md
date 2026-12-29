# imp.free-chaus-clopen · implication · draft translation

prop.free-chaus-universal + def.hausdorff + prop.closed-closure-laws + def.clopen + def.cardinal + def.power-set ⇒ prop.free-chaus-clopen

Extend characteristic functions, then separate points by clopen neighborhoods

By `prop.free-chaus-universal`, the characteristic function of $A$ extends uniquely to a continuous map from $\beta I$ to the discrete two-point space. Its fiber of value one $U$ is clopen, with $U\cap I=A$. For any clopen set $V$, because $I$ is dense and $V$ is open, $V\cap I$ is dense in $V$. Also $V$ is closed, so $V=\overline{V\cap I}$. In particular, $U=\overline A$.

> continued in proofs/imp.free-chaus-clopen.en.2.md
