import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';

type Post = {
  id: number;
  user_id: number;
  title: string;
  body: string;
};

type Comment = {
  id: number;
  post_id: number;
  name: string;
  email: string;
  body: string;
};

export default function PostDetailScreen({ route }: any) {
  const { post } = route.params as { post: Post };
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://gorest.co.in/public/v2/posts/${post.id}/comments`)
      .then(res => res.json())
      .then(data => {
        setComments(data);
        setLoading(false);
      });
  }, []);

  const renderHeader = () => (
    <View>
      <View style={styles.postCard}>
        <View style={styles.row}>
          <Image source={{ uri: `https://i.pravatar.cc/50?u=${post.user_id}` }} style={styles.avatar} />
          <Text style={styles.username}>User {post.user_id}</Text>
        </View>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body}>{post.body}</Text>
      </View>
      <Text style={styles.commentsHeading}>Comments</Text>
      {loading && <ActivityIndicator size="large" color="#6C63FF" style={{ marginTop: 20 }} />}
    </View>
  );

  return (
    <FlatList
      data={comments}
      keyExtractor={item => item.id.toString()}
      contentContainerStyle={styles.list}
      ListHeaderComponent={renderHeader}
      renderItem={({ item }) => (
        <View style={styles.commentCard}>
          <View style={styles.row}>
            <Image source={{ uri: `https://i.pravatar.cc/50?u=${item.email}` }} style={styles.avatar} />
            <Text style={styles.username}>{item.name}</Text>
          </View>
          <Text style={styles.commentBody}>{item.body}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  username: { fontWeight: '600', color: '#6C63FF' },
  title: { fontSize: 17, fontWeight: '700', color: '#1a1a1a', marginBottom: 8 },
  body: { fontSize: 14, color: '#444', lineHeight: 22 },
  commentsHeading: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
  commentCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  commentBody: { fontSize: 13, color: '#555', lineHeight: 20 },
});