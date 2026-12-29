# imp.fa-baire-opensubset · implication · draft translation

Suppose $O_n$ are dense and open in $\Omega$. Write $O_n = \Omega \cap O_n'$, where $O_n'$ is open in $X$. Define $G_n := O_n' \cup (X \setminus \overline{\Omega})$, an open set in $X$.
We claim that $G_n$ is dense in $X$. Take any nonempty open set $U$. If $U \cap \Omega = \emptyset$, then the open set $U$ is disjoint from $\Omega$, hence also from $\overline{\Omega}$, and $U \subseteq X \setminus \overline{\Omega} \subseteq G_n$. Otherwise $U \cap \Omega$ is nonempty and open in $\Omega$, and meets the dense set $O_n$, so $U \cap O_n' \ne \emptyset$.
By the Baire property of $X$, $\bigcap_n G_n$ is dense in $X$. Take any nonempty open set in $\Omega$, denoted $V$ (since $\Omega$ is open, 

> continued in proofs/imp.fa-baire-opensubset.en.3.md
