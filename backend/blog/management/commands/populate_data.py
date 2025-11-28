from django.core.management.base import BaseCommand
from blog.models import Category, Tag


class Command(BaseCommand):
    help = 'Populate database with sample categories and tags'

    def handle(self, *args, **kwargs):
        # Create Categories
        categories_data = [
            {'name': 'Technology', 'description': 'Articles about technology, programming, and software development'},
            {'name': 'Lifestyle', 'description': 'Posts about lifestyle, health, and personal growth'},
            {'name': 'Travel', 'description': 'Travel guides, tips, and destination reviews'},
            {'name': 'Food', 'description': 'Recipes, restaurant reviews, and cooking tips'},
            {'name': 'Business', 'description': 'Business insights, entrepreneurship, and career advice'},
        ]

        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={'description': cat_data['description']}
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created category: {category.name}'))
            else:
                self.stdout.write(self.style.WARNING(f'Category already exists: {category.name}'))

        # Create Tags
        tags_data = [
            'Python', 'JavaScript', 'React', 'Django', 'Web Development',
            'AI', 'Machine Learning', 'Tutorial', 'Guide', 'Tips',
            'Productivity', 'Design', 'UX', 'Security', 'Database',
            'Cloud', 'DevOps', 'Mobile', 'iOS', 'Android'
        ]

        for tag_name in tags_data:
            tag, created = Tag.objects.get_or_create(name=tag_name)
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created tag: {tag.name}'))
            else:
                self.stdout.write(self.style.WARNING(f'Tag already exists: {tag.name}'))

        self.stdout.write(self.style.SUCCESS(f'\n✅ Done! Created {len(categories_data)} categories and {len(tags_data)} tags'))
